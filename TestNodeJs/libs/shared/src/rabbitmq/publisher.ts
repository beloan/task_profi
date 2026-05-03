import * as amqp from "amqplib";
import { ConfirmChannel, Connection, Options } from "amqplib";
import { DEFAULT_QUEUE_NAME } from "./rabbitmq.config";

export interface PublisherOptions {
  url: string;
  queue: string;
  connectRetries?: number;
  retryDelayMs?: number;
}

export class RabbitPublisher {
  private connection: any = null;
  private channel: any = null;
  private readonly options: PublisherOptions;

  constructor(options: PublisherOptions) {
    this.options = Object.assign(
      { queue: DEFAULT_QUEUE_NAME, connectRetries: 5, retryDelayMs: 1000 },
      options,
    );
  }

  async publish(message: Record<string, unknown>, headers?: Options.Publish["headers"]): Promise<void> {
    const channel = await this.getChannel();
    const payload = Buffer.from(JSON.stringify(message));

    channel.sendToQueue(this.options.queue, payload, {
      persistent: true,
      contentType: "application/json",
      headers,
    });

    await channel.waitForConfirms();
  }

  private async getChannel(): Promise<ConfirmChannel> {
    if (this.channel) {
      return this.channel;
    }

    await this.connectWithRetry();

    if (!this.connection) {
      throw new Error("RabbitMQ connection not available");
    }

    this.channel = (await (this.connection as any).createConfirmChannel()) as ConfirmChannel;
    await this.channel!.assertQueue(this.options.queue, { durable: true });

    return this.channel!;
  }

  private async connectWithRetry(): Promise<void> {
    const retries = this.options.connectRetries ?? 5;
    const delayMs = this.options.retryDelayMs ?? 1000;

    for (let attempt = 1; attempt <= retries; attempt += 1) {
      try {
        this.connection = await amqp.connect(this.options.url);
        this.connection.on("close", () => {
          this.connection = null;
          this.channel = null;
        });
        return;
      } catch (error) {
        if (attempt >= retries) {
          throw error;
        }
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
}
