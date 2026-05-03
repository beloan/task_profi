import { Injectable, Logger } from "@nestjs/common";
import { v4 as uuidv4 } from "uuid";
import { RabbitPublisher } from "@shared/index";
import { CreateEventDto } from "../dto/create-event.dto";

@Injectable()
export class ProducerService {
  private readonly logger = new Logger(ProducerService.name);

  constructor(private readonly publisher: RabbitPublisher) {}

  async publish(dto: CreateEventDto): Promise<{ eventId: string }> {
    const eventId = uuidv4();
    const payload = {
      ...(dto.payload ?? {}),
      ...(dto.chatId ? { chatId: dto.chatId } : {}),
    };
    const event = {
      eventId,
      type: dto.type,
      payload,
      timestamp: new Date().toISOString(),
    };

    await this.publisher.publish(event, { eventId });
    this.logger.log(`Published event ${eventId}`);

    return { eventId };
  }
}
