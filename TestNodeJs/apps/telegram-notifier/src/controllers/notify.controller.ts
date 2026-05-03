import { Body, Controller, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { NotifyDto } from "../dto/notify.dto";
import { TelegramService } from "../services/telegram.service";

@ApiTags("notify")
@Controller()
export class NotifyController {
  constructor(private readonly telegramService: TelegramService) {}

  @Post("notify")
  async notify(@Body() dto: NotifyDto): Promise<{ ok: boolean }> {
    await this.telegramService.send(dto.text, dto.chatId);
    return { ok: true };
  }
}
