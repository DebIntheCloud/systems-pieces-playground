import { Request, Response, NextFunction } from "express";

const requests = new Map<string, { count: number; timestamp: number }>();

const LIMIT = 5;
const WINDOW = 10_000; // 10 seconds

export function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip;
  const now = Date.now();

  const entry = requests.get(ip);

  if (!entry) {
    requests.set(ip, { count: 1, timestamp: now });
    return next();
  }

  if (now - entry.timestamp > WINDOW) {
    requests.set(ip, { count: 1, timestamp: now });
    return next();
  }

  if (entry.count >= LIMIT) {
    return res.status(429).json({ error: "Too many requests" });
  }

  entry.count += 1;
  next();
}