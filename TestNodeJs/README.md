# Nest.js RabbitMQ Telegram Microservices

Монорепозиторий с тремя Nest.js микросервисами: Producer (HTTP API), Consumer (RabbitMQ), Telegram Notifier (HTTP API).

## Архитектура

1. **Producer** — HTTP API (порт 3001) для публикации событий в RabbitMQ
   - Генерирует UUID для каждого события (идемпотентность)
   - Подтверждает отправку через confirm-channel
   - Swagger: http://localhost:3001/docs

2. **Consumer** — RabbitMQ слушатель, обрабатывает события
   - Ручное подтверждение (ack/nack)
   - Механизм retry с настраиваемыми задержкой и лимитом
   - In-memory хранилище обработанных `eventId` для идемпотентности
   - Переотправляет события в Telegram Notifier

3. **Telegram Notifier** — HTTP API (порт 3002) для отправки уведомлений в Telegram
   - Принимает события от Consumer
   - Отправляет сообщения через Telegram Bot API
   - Swagger: http://localhost:3002/docs

## Требования

- Node.js 20+
- RabbitMQ (локально или через Docker)
- Telegram Bot Token и Chat ID

## Настройка

### 1. Установить зависимости
```bash
npm install
```

### 2. Настроить переменные окружения
Скопировать `.env.example` в `.env` и установить:
```bash
cp .env.example .env
```

Обязательно добавить Telegram учетные данные:
```
TELEGRAM_BOT_TOKEN=<your_bot_token>
TELEGRAM_CHAT_ID=<your_chat_id>
```

## Запуск с Docker (рекомендуется)

```bash
docker compose up --build
```

Доступно:
- Producer API: http://localhost:3001/docs
- Telegram Notifier API: http://localhost:3002/docs
- RabbitMQ Management: http://localhost:15672 (guest/guest)

## Локальный запуск (без Docker)

### Предварительно: RabbitMQ

**Вариант 1: Установить RabbitMQ локально**
- Windows: скачать с https://www.rabbitmq.com/install-windows.html
- macOS: `brew install rabbitmq`
- Linux: `apt-get install rabbitmq-server` (Ubuntu/Debian)

**Вариант 2: RabbitMQ в Docker контейнере (если Docker доступен)**
```bash
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3.13-management
```

### Запустить сервисы

В трех отдельных терминалах:

```bash
# Terminal 1: Producer
npm run start:dev:producer

# Terminal 2: Telegram Notifier
npm run start:dev:telegram

# Terminal 3: Consumer
npm run start:dev:consumer
```

## Тестирование

### 1. Собрать проект
```bash
npm run build
```

### 2. Unit тесты
```bash
npm test
```

### 3. E2E тесты
```bash
npm run test:e2e
```

### 4. Протестировать API вручную

**PowerShell:**
```powershell
$body = @{
  type='order.created'
  payload=@{orderId=123; customerName='John'}
  chatId='@cheboksinec1_bot'
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3001/events `
  -Method POST `
  -ContentType 'application/json' `
  -Body $body
```

**Bash/curl:**
```bash
curl -X POST http://localhost:3001/events \
  -H "Content-Type: application/json" \
  -d '{
    "type": "order.created",
    "payload": {"orderId": 123, "customerName": "John"},
    "chatId": "@cheboksinec1_bot"
  }'
```

**Ожидаемый ответ:**
```json
{
  "eventId": "550e8400-e29b-41d4-a716-446655440000"
}
```

## Поток данных

```
POST /events (Producer)
    ↓
RabbitMQ (очередь "events")
    ↓
Consumer (обработка + ручное ack)
    ↓
POST /notify (Telegram Notifier)
    ↓
Telegram Bot API
    ↓
Telegram Chat
```

## Конфигурация

### Переменные окружения (`.env`)

| Переменная | По умолчанию | Описание |
|---|---|---|
| `RABBITMQ_URL` | `amqp://guest:guest@localhost:5672` | RabbitMQ connection string |
| `QUEUE_NAME` | `events` | Имя основной очереди |
| `RETRY_DELAY_MS` | `5000` | Задержка перед retry (мс) |
| `MAX_RETRIES` | `5` | Максимум попыток обработки |
| `TELEGRAM_BOT_TOKEN` | — | Telegram Bot API token |
| `TELEGRAM_CHAT_ID` | — | Telegram chat ID или username |
| `TELEGRAM_NOTIFIER_URL` | `http://localhost:3002/notify` | URL Telegram Notifier |
| `PRODUCER_PORT` | `3001` | Порт Producer |
| `TELEGRAM_NOTIFIER_PORT` | `3002` | Порт Telegram Notifier |

## Примечания

### Идемпотентность
- Consumer хранит обработанные `eventId` в памяти (Set)
- В production заменить на Redis или database для масштабируемости
- См. `apps/consumer/src/services/consumer.service.ts` строка 11-13

### Retry механизм
- Неудачные сообщения переотправляются в `events.retry` очередь с TTL
- Dead-letter exchange пересылает в основную очередь после TTL
- Лимит `MAX_RETRIES` отказывает сообщение после N попыток

### Обработка ошибок
- Consumer логирует успешные и неудачные обработки
- Telegram ошибки (невалидный токен, закрытый чат) логируются но не вызывают retry Consumer

## Архитектурные решения

- **SOLID принципы**: Отделены ответственности (Publisher, Consumer, Forwarder, Telegram Service)
- **Модульная архитектура**: Общая lib (`libs/shared`) для DTO и конфигов
- **Type-safe**: TypeScript + class-validator для валидации DTO
- **Документирование**: Swagger OpenAPI для каждого HTTP сервиса

## Развертывание

### Production рекомендации
1. Заменить in-memory idempotency хранилище на Redis
2. Добавить DLQ (Dead Letter Queue) для failed сообщений
3. Включить логирование структурированного формата (JSON)
4. Добавить healthcheck endpoints
5. Настроить мониторинг RabbitMQ метрик
6. Использовать env-specific конфигурацию

## Лицензия

MIT
