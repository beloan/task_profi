"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ProducerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProducerService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const index_1 = require("../../../../libs/shared/src/index");
let ProducerService = ProducerService_1 = class ProducerService {
    constructor(publisher) {
        this.publisher = publisher;
        this.logger = new common_1.Logger(ProducerService_1.name);
    }
    async publish(dto) {
        const eventId = (0, uuid_1.v4)();
        const payload = {
            ...(dto.payload ?? {}),
            ...(dto.chatId ? { chatId: dto.chatId } : {}),
        };
        const event = {
            eventId,
            type: dto.type,
            payload,
            timestamp: new Date().toISOString(),
        };
        await this.publisher.publish(event, { eventId });
        this.logger.log(`Published event ${eventId}`);
        return { eventId };
    }
};
exports.ProducerService = ProducerService;
exports.ProducerService = ProducerService = ProducerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [index_1.RabbitPublisher])
], ProducerService);
//# sourceMappingURL=producer.service.js.map