import { NotifyDto } from "../dto/notify.dto";
import { TelegramService } from "../services/telegram.service";
export declare class NotifyController {
    private readonly telegramService;
    constructor(telegramService: TelegramService);
    notify(dto: NotifyDto): Promise<{
        ok: boolean;
    }>;
}
