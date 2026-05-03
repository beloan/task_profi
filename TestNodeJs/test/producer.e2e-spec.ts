import { Test } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import request from "supertest";
import { AppModule } from "../apps/producer/src/app.module";
import { RabbitPublisher } from "@shared/index";

describe("ProducerController (e2e)", () => {
  let app: INestApplication;
  const publisher = {
    publish: jest.fn().mockResolvedValue(undefined),
  } as unknown as RabbitPublisher;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(RabbitPublisher)
      .useValue(publisher)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("POST /events returns eventId", async () => {
    await request(app.getHttpServer())
      .post("/events")
      .send({ type: "order.created", payload: { id: 1 } })
      .expect(201)
      .expect((res) => {
        if (!res.body.eventId) {
          throw new Error("eventId missing");
        }
      });
  });
});
