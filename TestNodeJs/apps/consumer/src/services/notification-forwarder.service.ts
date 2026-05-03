import { Injectable, Logger } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { lastValueFrom } from "rxjs";
import { NotificationEvent } from "@shared/index";

@Injectable()
export class NotificationForwarderService {
  private readonly logger = new Logger(NotificationForwarderService.name);
  private readonly notifierUrl = process.env.TELEGRAM_NOTIFIER_URL || "http://telegram-notifier:3002/notify";

  constructor(private readonly httpService: HttpService) {}

  async forward(event: NotificationEvent): Promise<void> {
    const text = `Event ${event.type}\n${JSON.stringify(event.payload)}`;
    const chatId = (event.payload?.chatId as string | undefined) ?? undefined;

    await lastValueFrom(
      this.httpService.post(this.notifierUrl, {
        text,
        chatId,
      }),
    );

    this.logger.log(`Forwarded event ${event.eventId}`);
  }
}
