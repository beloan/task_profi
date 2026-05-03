"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ConsumerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsumerService = void 0;
const common_1 = require("@nestjs/common");
const amqp = __importStar(require("amqplib"));
const index_1 = require("../../../../libs/shared/src/index");
const notification_forwarder_service_1 = require("./notification-forwarder.service");
let ConsumerService = ConsumerService_1 = class ConsumerService {
    constructor(forwarder) {
        this.forwarder = forwarder;
        this.logger = new common_1.Logger(ConsumerService_1.name);
        this.connection = null;
        this.channel = null;
        this.processedIds = new Set();
        this.queueName = (0, index_1.getQueueName)();
        this.retryQueueName = `${this.queueName}.retry`;
        this.retryDelayMs = (0, index_1.getRetryDelayMs)();
        this.maxRetries = (0, index_1.getMaxRetries)();
    }
    async onModuleInit() {
        await this.connect();
        await this.startConsuming();
    }
    async onModuleDestroy() {
        await this.channel?.close();
        await this.connection?.close();
    }
    async connect() {
        this.connection = await amqp.connect((0, index_1.getRabbitmqUrl)());
        this.channel = await this.connection.createChannel();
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
    async startConsuming() {
        if (!this.channel) {
            throw new Error("RabbitMQ channel not initialized");
        }
        await this.channel.consume(this.queueName, (msg) => this.handleMessage(msg), {
            noAck: false,
        });
    }
    async handleMessage(msg) {
        if (!msg || !this.channel) {
            return;
        }
        try {
            const content = msg.content.toString();
            const event = JSON.parse(content);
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
        }
        catch (error) {
            this.logger.error(`Failed to process message: ${error.message}`);
            await this.retry(msg);
        }
    }
    async retry(msg) {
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
};
exports.ConsumerService = ConsumerService;
exports.ConsumerService = ConsumerService = ConsumerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [notification_forwarder_service_1.NotificationForwarderService])
], ConsumerService);
//# sourceMappingURL=consumer.service.js.map