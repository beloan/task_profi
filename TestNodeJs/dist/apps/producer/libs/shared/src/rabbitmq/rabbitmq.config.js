"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_RABBITMQ_URL = exports.DEFAULT_QUEUE_NAME = void 0;
exports.getQueueName = getQueueName;
exports.getRabbitmqUrl = getRabbitmqUrl;
exports.getRetryDelayMs = getRetryDelayMs;
exports.getMaxRetries = getMaxRetries;
exports.DEFAULT_QUEUE_NAME = "events";
exports.DEFAULT_RABBITMQ_URL = "amqp://guest:guest@rabbitmq:5672";
function getQueueName() {
    return process.env.QUEUE_NAME || exports.DEFAULT_QUEUE_NAME;
}
function getRabbitmqUrl() {
    return process.env.RABBITMQ_URL || exports.DEFAULT_RABBITMQ_URL;
}
function getRetryDelayMs() {
    const value = Number(process.env.RETRY_DELAY_MS || "5000");
    return Number.isFinite(value) ? value : 5000;
}
function getMaxRetries() {
    const value = Number(process.env.MAX_RETRIES || "5");
    return Number.isFinite(value) ? value : 5;
}
//# sourceMappingURL=rabbitmq.config.js.map