import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { NotifyController } from "./controllers/notify.controller";
import { TelegramService } from "./services/telegram.service";

@Module({
  imports: [HttpModule],
  controllers: [NotifyController],
  providers: [TelegramService],
})
export class AppModule {}
