import { CreateEventDto } from "../dto/create-event.dto";
import { ProducerService } from "../services/producer.service";
export declare class ProducerController {
    private readonly producerService;
    constructor(producerService: ProducerService);
    publish(dto: CreateEventDto): Promise<{
        eventId: string;
    }>;
}
