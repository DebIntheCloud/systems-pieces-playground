import { Router } from "express";
import { createCorrelationId, log } from "../lib/logger";
import { z} from "zod";
import { queue } from "../lib/queue";


export const webhookRouter = Router();

const customerCreatedSchema = z.object({
  id: z.number(),
  name: z.string(),
});

webhookRouter.post("/porco-comemillo", (req, res) => {

  const cid = createCorrelationId("wh");

  log(cid, "Webhook received", req.body);

  const result = customerCreatedSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({ error: "Invalid payload" });
  }

  // enqueue instead of processing here
  queue.push({ id: cid, payload: result.data, attempts: 0 });
  
  log(cid, "Enqueued job", { queueLength: queue.length });

  return res.status(200).json({ received: true, correlationId: cid });
});

