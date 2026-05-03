import { OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { NotificationForwarderService } from "./notification-forwarder.service";
export declare class ConsumerService implements OnModuleInit, OnModuleDestroy {
    private readonly forwarder;
    private readonly logger;
    private connection;
    private channel;
    private readonly processedIds;
    private readonly queueName;
    private readonly retryQueueName;
    private readonly retryDelayMs;
    private readonly maxRetries;
    constructor(forwarder: NotificationForwarderService);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    private connect;
    private startConsuming;
    private handleMessage;
    private retry;
}
