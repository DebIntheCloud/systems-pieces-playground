import crypto from "crypto";

export function createCorrelationId(prefix = "c") {
  return `${prefix}_${crypto.randomUUID()}`;
}

export function log(cid: string, message: string, data?: unknown) {
  if (data !== undefined) {
    console.log(`[${cid}] ${message}`, data);
  } else {
    console.log(`[${cid}] ${message}`);
  }
}