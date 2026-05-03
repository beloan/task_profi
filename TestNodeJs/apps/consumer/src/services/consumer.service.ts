import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import * as amqp from "amqplib";
import { ConsumeMessage } from "amqplib";
import { NotificationEvent, getMaxRetries, getQueueName, getRabbitmqUrl, getRetryDelayMs } from "@shared/index";
import { NotificationForwarderService } from "./notification-forwarder.service";

@Injectable()
export class ConsumerService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(ConsumerService.name);
  private connection: any = null;
  private channel: any = null;
  private readonly processedIds = new Set<string>();
  private readonly queueName = getQueueName();
  private readonly retryQueueName = `${this.queueName}.retry`;
  private readonly retryDelayMs = getRetryDelayMs();
  private readonly maxRetries = getMaxRetries();

  constructor(private readonly forwarder: NotificationForwarderService) {}

  async onModuleInit(): Promise<void> {
    await this.connect();
    await this.startConsuming();
  }

  async onModuleDestroy(): Promise<void> {
    await this.channel?.close();
    await this.connection?.close();
  }

  private async connect(): Promise<void> {
    this.connection = await amqp.connect(getRabbitmqUrl());
    this.channel = await (this.connection as any).createChannel();
    await this.channel.assertQueue(this.queueName, { durable: true });
    await this.channel.assertQueue(this.retryQueueName, {
      durable: true,
      arguments: {
        "x-message-ttl": this.retryDelayMs,
        "x-dead-letter-exchange": "",
        "x-dead-letter-routing-key": this.queueName,
      },
    });
    await this.channel.prefetch(10);

    this.logger.log(`Connected to RabbitMQ, queue: ${this.queueName}`);
  }

  private async startConsuming(): Promise<void> {
    if (!this.channel) {
      throw new Error("RabbitMQ channel not initialized");
    }

    await this.channel.consume(this.queueName, (msg: ConsumeMessage | null) => this.handleMessage(msg), {
      noAck: false,
    });
  }

  private async handleMessage(msg: ConsumeMessage | null): Promise<void> {
    if (!msg || !this.channel) {
      return;
    }

    try {
      const content = msg.content.toString();
      const event = JSON.parse(content) as NotificationEvent;

      if (this.processedIds.has(event.eventId)) {
        this.logger.warn(`Duplicate event ${event.eventId} skipped`);
        this.channel.ack(msg);
        return;
      }

      await this.forwarder.forward(event);
      this.processedIds.add(event.eventId);
      if (this.processedIds.size > 10000) {
        this.processedIds.clear();
      }
      this.channel.ack(msg);
      this.logger.log(`Processed event ${event.eventId}`);
    } catch (error) {
      this.logger.error(`Failed to process message: ${(error as Error).message}`);
      await this.retry(msg);
    }
  }

  private async retry(msg: ConsumeMessage): Promise<void> {
    if (!this.channel) {
      return;
    }

    const currentRetries = Number(msg.properties.headers?.["x-retry-count"] || 0);

    if (currentRetries >= this.maxRetries) {
      this.logger.error("Max retries reached, discarding message");
      this.channel.ack(msg);
      return;
    }

    const newHeaders = {
      ...(msg.properties.headers ?? {}),
      "x-retry-count": currentRetries + 1,
    };

    this.channel.sendToQueue(this.retryQueueName, msg.content, {
      headers: newHeaders,
      persistent: true,
      contentType: "application/json",
    });

    this.channel.ack(msg);
    this.logger.warn(`Requeued message, retry ${currentRetries + 1}`);
  }
}
