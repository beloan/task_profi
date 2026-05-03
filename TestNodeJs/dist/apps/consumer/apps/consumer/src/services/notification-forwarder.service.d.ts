import { HttpService } from "@nestjs/axios";
import { NotificationEvent } from "@shared/index";
export declare class NotificationForwarderService {
    private readonly httpService;
    private readonly logger;
    private readonly notifierUrl;
    constructor(httpService: HttpService);
    forward(event: NotificationEvent): Promise<void>;
}
