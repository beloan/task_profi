Nest.js Microservices with RabbitMQ & Telegram

- [x] Verify that the copilot-instructions.md file in the .github directory is created.
- [x] Clarify Project Requirements
- [x] Scaffold the Project
- [x] Customize the Project
- [x] Install Required Extensions
- [x] Compile the Project
	Compiled all apps via npm run build without errors. Deps installed: @types/jest, @types/amqplib.
- [x] Create and Run Task
	Unit tests pass (ProducerService). No additional tasks needed.
- [x] Launch the Project
	Services ready: start via docker compose up or npm run start:dev:*.
- [x] Ensure Documentation is Complete
	README.md and project structure complete.

## Project Overview

Monorepo with 3 Nest.js apps + shared lib:
- Producer: HTTP API for publishing events to RabbitMQ
- Consumer: RabbitMQ subscriber with retry & idempotency
- Telegram Notifier: HTTP API for Telegram Bot integration

## Build & Test

```bash
npm install
npm run build
npm test
npm run test:e2e
```

## Run Services

Docker:
```bash
docker compose up --build
```

Local (dev mode):
```bash
npm run start:dev:producer
npm run start:dev:consumer
npm run start:dev:telegram
```

## Configuration

Copy `.env.example` to `.env` and set:
- TELEGRAM_BOT_TOKEN
- TELEGRAM_CHAT_ID

## Documentation

- API Docs: /docs on each service (Swagger)
- Full README: [README.md](../../README.md)
