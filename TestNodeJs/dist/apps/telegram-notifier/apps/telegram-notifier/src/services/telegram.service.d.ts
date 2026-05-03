import { HttpService } from "@nestjs/axios";
export declare class TelegramService {
    private readonly httpService;
    private readonly logger;
    private readonly token;
    private readonly defaultChatId;
    constructor(httpService: HttpService);
    send(text: string, chatId?: string): Promise<void>;
}
