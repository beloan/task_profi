import { Body, Controller, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { CreateEventDto } from "../dto/create-event.dto";
import { ProducerService } from "../services/producer.service";

@ApiTags("events")
@Controller()
export class ProducerController {
  constructor(private readonly producerService: ProducerService) {}

  @Post("events")
  async publish(@Body() dto: CreateEventDto): Promise<{ eventId: string }> {
    return this.producerService.publish(dto);
  }
}
