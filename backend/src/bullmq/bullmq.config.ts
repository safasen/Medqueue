import { Queue } from "bullmq";
import { Redis } from "ioredis";

export const connection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', { 
    maxRetriesPerRequest: null,
});

export const triageQueue = new Queue('triage', { connection });

export const assignmentQueue = new Queue('assignment', { connection });

export const notificationQueue = new Queue('notification', { connection });
