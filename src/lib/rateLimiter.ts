import { Request, Response, NextFunction } from "express";

const requests = new Map<string, { count: number; timestamp: number }>();

const LIMIT = 5;
const WINDOW = 10_000; // 10 seconds

export function rateLimiter(req: Request, res: Response, next: NextFunction) { 
  const ip = req.ip ?? "unknown"; // ?? means "if null or undefined, use the value on the right"
  const now = Date.now();

  const entry = requests.get(ip); //requests (the Map storing request info); get() = asks the Map for a value; ip: the key we are searching for; entry= the result we store;

  if (!entry) { //“ If no entry exists → create one → allow request"
    requests.set(ip, { count: 1, timestamp: now });
    return next();
  }

  if (now - entry.timestamp > WINDOW) {  //If window expired → reset counter → allow request
    requests.set(ip, { count: 1, timestamp: now });
    return next();
  }

  if (entry.count >= LIMIT) { //️⃣ If request count exceeded → block request
    return res.status(429).json({ error: "Too many requests" });
  }

  entry.count += 1; // Otherwise → increment count → allow request
  next(); 
}