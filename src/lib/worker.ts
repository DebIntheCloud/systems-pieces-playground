import { queue } from "./queue";
import { log } from "./logger";

const MAX_ATTEMPTS = 3;

export function startWorker() { 

    setInterval(() => { 
        const job = queue.shift(); 
        if (!job) return;

        log(job.id, `Processing attempt ${job.attempts + 1}`, job.payload);

        const shouldFail = Math.random() < 0.5;

        if (shouldFail) { 
            job.attempts += 1;

        if (job.attempts <= MAX_ATTEMPTS) {
            console.log(`❌ Failed (attempt ${job.attempts}). Re-queueing:`, job.payload);
            queue.push(job); // simple retry
        } else {
            console.log("🧨 Failed too many times. Dropping job:", job.payload);
        }

        return;
        }

        console.log("✅ Processing succeeded:", job.payload);
    }, 3000);


}