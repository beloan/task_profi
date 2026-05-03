import { RabbitPublisher } from "@shared/index";
import { CreateEventDto } from "../dto/create-event.dto";
export declare class ProducerService {
    private readonly publisher;
    private readonly logger;
    constructor(publisher: RabbitPublisher);
    publish(dto: CreateEventDto): Promise<{
        eventId: string;
    }>;
}
