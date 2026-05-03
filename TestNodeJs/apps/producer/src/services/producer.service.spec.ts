import { ProducerService } from "./producer.service";
import { RabbitPublisher } from "@shared/index";

describe("ProducerService", () => {
  it("publishes an event and returns eventId", async () => {
    const publisher = {
      publish: jest.fn().mockResolvedValue(undefined),
    } as unknown as RabbitPublisher;

    const service = new ProducerService(publisher);
    const result = await service.publish({ type: "test", payload: { ok: true } });

    expect(result.eventId).toBeDefined();
    expect(publisher.publish).toHaveBeenCalledTimes(1);
  });
});
