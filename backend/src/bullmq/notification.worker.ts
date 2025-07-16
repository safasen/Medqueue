import { Worker } from "bullmq";
import { PrismaClient } from "../../generated/prisma";
import { connection } from "./bullmq.config";
import Redis from "ioredis";


const prisma = new PrismaClient()
const publisher = new Redis()

console.log('👷 Notification worker booted');

export const notificationWorker = new Worker(
    'notification',
    async (job) => {
      const { doctorId, caseId } = job.data;
      
      const doctor = await prisma.user.findUnique({ where: { id: doctorId } });
      const caseRecord = await prisma.case.findUnique({ where: { id: caseId } });
  
      if (!doctor || !caseRecord) {
        throw new Error('Doctor or Case not found for notification');
      }
  
      publisher.publish(
        "notify-doctor",
        JSON.stringify({
          doctorId,
          caseId,
          message: "You have a new assigned case",
        })
      );
    },
    {
      connection: connection,
      concurrency: 3,
    }
  );