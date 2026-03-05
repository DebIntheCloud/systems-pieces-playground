# Systems Pieces Playground

This repository is a small backend systems playground used to build and understand common backend infrastructure components from scratch.

The goal of this project is to learn how real backend systems work internally by implementing small, focused pieces instead of building full applications.

The project simulates a simple event-driven processing system.

## Architecture Overview

Request Flow

Webhook Request
↓
Validation Layer (Zod)
↓
In-Memory Queue
↓
Worker
↓
Retry Mechanism
↓
Structured Logging with Correlation IDs

The system receives webhook events, validates the payload, places the job in a queue, and processes it asynchronously with retry handling.

## Implemented Components

Webhook Receiver
Receives POST requests from external systems and acts as the entry point of the system.

Validation Layer
Payload validation using Zod schemas to ensure incoming data has the expected structure.

In-Memory Queue
A simple in-memory queue used to decouple request handling from background processing.

Worker
Background worker that pulls jobs from the queue and processes them.

Retry Mechanism
Failed jobs are retried a limited number of times before being dropped.

Correlation ID Logger
Each request is assigned a correlation ID so logs across the system can be traced back to a single event.

## Project Structure

```
src/
  server.ts

  routes/
    webhooks.ts

  schemas/
    customerCreatedSchema.ts

  lib/
    queue.ts
    worker.ts
    logger.ts
```

Routes handle HTTP logic.
Schemas define data validation.
Lib contains reusable system components.

## Example Log Flow

```
[wh_9b79...] Webhook received { id: 1, name: 'Deb' }
[wh_9b79...] Enqueued job { queueLength: 1 }
[wh_9b79...] Processing attempt 1
[wh_9b79...] Failed (attempt 1)
[wh_9b79...] Processing attempt 2
[wh_9b79...] Processing succeeded
```

Correlation IDs allow tracking the full lifecycle of a single event through the system.

## Running the Project

Install dependencies

```
npm install
```

Start the server

```
npm run dev
```

The server will start on

```
http://localhost:3000
```

## Testing the Webhook

Example request:

```
curl -X POST http://localhost:3000/webhooks/porco-comemillo \
-H "Content-Type: application/json" \
-d '{"id":1,"name":"Deb"}'
```

## Future Improvements

Rate limiter middleware
Dead-letter queue for failed jobs
Persistent queue storage
Metrics and monitoring
Message broker integration (Kafka or RabbitMQ)

## Purpose of This Repository

This project is intended as a learning exercise to better understand backend system design patterns such as queues, workers, retries, and structured logging.
