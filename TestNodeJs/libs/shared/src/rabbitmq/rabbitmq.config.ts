export const DEFAULT_QUEUE_NAME = "events";
export const DEFAULT_RABBITMQ_URL = "amqp://guest:guest@rabbitmq:5672";

export function getQueueName(): string {
  return process.env.QUEUE_NAME || DEFAULT_QUEUE_NAME;
}

export function getRabbitmqUrl(): string {
  return process.env.RABBITMQ_URL || DEFAULT_RABBITMQ_URL;
}

export function getRetryDelayMs(): number {
  const value = Number(process.env.RETRY_DELAY_MS || "5000");
  return Number.isFinite(value) ? value : 5000;
}

export function getMaxRetries(): number {
  const value = Number(process.env.MAX_RETRIES || "5");
  return Number.isFinite(value) ? value : 5;
}
