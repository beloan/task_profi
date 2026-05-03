import { Module } from "@nestjs/common";
import { ProducerController } from "./controllers/producer.controller";
import { ProducerService } from "./services/producer.service";
import { RabbitPublisher, getQueueName, getRabbitmqUrl } from "@shared/index";

@Module({
  controllers: [ProducerController],
  providers: [
    ProducerService,
    {
      provide: RabbitPublisher,
      useFactory: () =>
        new RabbitPublisher({
          url: getRabbitmqUrl(),
          queue: getQueueName(),
          connectRetries: 5,
          retryDelayMs: 1000,
        }),
    },
  ],
})
export class AppModule {}
