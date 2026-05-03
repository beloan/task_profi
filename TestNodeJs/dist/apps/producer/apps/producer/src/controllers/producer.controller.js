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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProducerController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_event_dto_1 = require("../dto/create-event.dto");
const producer_service_1 = require("../services/producer.service");
let ProducerController = class ProducerController {
    constructor(producerService) {
        this.producerService = producerService;
    }
    async publish(dto) {
        return this.producerService.publish(dto);
    }
};
exports.ProducerController = ProducerController;
__decorate([
    (0, common_1.Post)("events"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_event_dto_1.CreateEventDto]),
    __metadata("design:returntype", Promise)
], ProducerController.prototype, "publish", null);
exports.ProducerController = ProducerController = __decorate([
    (0, swagger_1.ApiTags)("events"),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [producer_service_1.ProducerService])
], ProducerController);
//# sourceMappingURL=producer.controller.js.map