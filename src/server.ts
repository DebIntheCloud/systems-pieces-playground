import express from "express";
import { webhookRouter } from "./routes/webhooks";
import {startWorker} from "./lib/worker";
import { rateLimiter } from "./lib/rateLimiter";

const app = express();

startWorker();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/webhooks", rateLimiter, webhookRouter);

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});