export declare const DEFAULT_QUEUE_NAME = "events";
export declare const DEFAULT_RABBITMQ_URL = "amqp://guest:guest@rabbitmq:5672";
export declare function getQueueName(): string;
export declare function getRabbitmqUrl(): string;
export declare function getRetryDelayMs(): number;
export declare function getMaxRetries(): number;
