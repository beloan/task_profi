import { Injectable, Logger } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { lastValueFrom } from "rxjs";

@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);
  private readonly token = process.env.TELEGRAM_BOT_TOKEN || "";
  private readonly defaultChatId = process.env.TELEGRAM_CHAT_ID || "";

  constructor(private readonly httpService: HttpService) {}

  async send(text: string, chatId?: string): Promise<void> {
    const targetChatId = chatId || this.defaultChatId;

    if (!this.token || !targetChatId) {
      throw new Error("Telegram credentials are not configured");
    }

    const url = `https://api.telegram.org/bot${this.token}/sendMessage`;
    await lastValueFrom(
      this.httpService.post(url, {
        chat_id: targetChatId,
        text,
      }),
    );

    this.logger.log(`Sent telegram message to ${targetChatId}`);
  }
}
