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
var NotificationForwarderService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationForwarderService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let NotificationForwarderService = NotificationForwarderService_1 = class NotificationForwarderService {
    constructor(httpService) {
        this.httpService = httpService;
        this.logger = new common_1.Logger(NotificationForwarderService_1.name);
        this.notifierUrl = process.env.TELEGRAM_NOTIFIER_URL || "http://telegram-notifier:3002/notify";
    }
    async forward(event) {
        const text = `Event ${event.type}\n${JSON.stringify(event.payload)}`;
        const chatId = event.payload?.chatId ?? undefined;
        await (0, rxjs_1.lastValueFrom)(this.httpService.post(this.notifierUrl, {
            text,
            chatId,
        }));
        this.logger.log(`Forwarded event ${event.eventId}`);
    }
};
exports.NotificationForwarderService = NotificationForwarderService;
exports.NotificationForwarderService = NotificationForwarderService = NotificationForwarderService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], NotificationForwarderService);
//# sourceMappingURL=notification-forwarder.service.js.map