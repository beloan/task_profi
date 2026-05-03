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
var TelegramService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelegramService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let TelegramService = TelegramService_1 = class TelegramService {
    constructor(httpService) {
        this.httpService = httpService;
        this.logger = new common_1.Logger(TelegramService_1.name);
        this.token = process.env.TELEGRAM_BOT_TOKEN || "";
        this.defaultChatId = process.env.TELEGRAM_CHAT_ID || "";
    }
    async send(text, chatId) {
        const targetChatId = chatId || this.defaultChatId;
        if (!this.token || !targetChatId) {
            throw new Error("Telegram credentials are not configured");
        }
        const url = `https://api.telegram.org/bot${this.token}/sendMessage`;
        await (0, rxjs_1.lastValueFrom)(this.httpService.post(url, {
            chat_id: targetChatId,
            text,
        }));
        this.logger.log(`Sent telegram message to ${targetChatId}`);
    }
};
exports.TelegramService = TelegramService;
exports.TelegramService = TelegramService = TelegramService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], TelegramService);
//# sourceMappingURL=telegram.service.js.map