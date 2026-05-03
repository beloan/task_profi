import { Options } from "amqplib";
export interface PublisherOptions {
    url: string;
    queue: string;
    connectRetries?: number;
    retryDelayMs?: number;
}
export declare class RabbitPublisher {
    private connection;
    private channel;
    private readonly options;
    constructor(options: PublisherOptions);
    publish(message: Record<string, unknown>, headers?: Options.Publish["headers"]): Promise<void>;
    private getChannel;
    private connectWithRetry;
}
