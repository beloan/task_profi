import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { ConsumerService } from "./services/consumer.service";
import { NotificationForwarderService } from "./services/notification-forwarder.service";

@Module({
  imports: [HttpModule],
  providers: [ConsumerService, NotificationForwarderService],
})
export class AppModule {}
