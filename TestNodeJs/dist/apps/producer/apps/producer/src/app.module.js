"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const producer_controller_1 = require("./controllers/producer.controller");
const producer_service_1 = require("./services/producer.service");
const index_1 = require("../../../libs/shared/src/index");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        controllers: [producer_controller_1.ProducerController],
        providers: [
            producer_service_1.ProducerService,
            {
                provide: index_1.RabbitPublisher,
                useFactory: () => new index_1.RabbitPublisher({
                    url: (0, index_1.getRabbitmqUrl)(),
                    queue: (0, index_1.getQueueName)(),
                    connectRetries: 5,
                    retryDelayMs: 1000,
                }),
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map