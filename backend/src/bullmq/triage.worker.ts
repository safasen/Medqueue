import { Worker } from "bullmq";
import { assignmentQueue, connection } from "./bullmq.config";
import { PrismaClient } from "../../generated/prisma";

const prisma = new PrismaClient();

export const worker = new Worker('triage', async (job) => {
    const { caseId, symptoms } = job.data;

    try {
        const result = await getTriage(symptoms)
        const stringify = JSON.stringify(result)

        await prisma.case.update({
            where: { id: caseId },
            data: {
                triageResult: stringify,
                status: 'TRIAGED'
            }
        })

        await assignmentQueue.add('assignment', {
            caseId,
            triageResult: result
        })

        console.log(`Triage result for case ${caseId}: ${result}`);
    } catch (error) {
        console.error(`Error triaging case ${caseId}: ${error}`);
        throw error;
    }

    
}, {
    connection: connection,
    concurrency: 2
})


async function getTriage(symptoms: string) {
    const res = await fetch('http://localhost:8000/triage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ symptoms }),
    });
  
    if (!res.ok) {
      const error = await res.text();
      throw new Error(`FastAPI error (${res.status}): ${error}`);
    }
  
    return res.json();
  }

