export type Job<T> = { id: string; payload: T; attempts: number };

export const queue: Job<any>[] = []; //creates and stores the array with the jobs that webhooks.ts sends to this file