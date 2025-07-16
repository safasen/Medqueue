import { Worker } from "bullmq";
import { PrismaClient } from "../../generated/prisma";
import { connection, notificationQueue } from "./bullmq.config";


const prisma = new PrismaClient();

export const assignmentWorker = new Worker(
    'assignment',
    async (job) => {
        const { caseId, triageResult} = job.data;

        const speciality = triageResult.Speciality;

        const doctor = await prisma.user.findMany({
            where: {
                role: 'DOCTOR',
                speciality
            },
            include: {
                case: true
            }
        }) 

        if (!doctor.length) {
            console.warn(`No doctors for ${speciality}`)
            return
        }

        const selected = doctor.reduce((prev, curr) => 
            (prev.case.length < curr.case.length ? prev : curr)
        )

        await prisma.case.update({
            where: {
                id: caseId
            },
            data: {
                doctorId: selected.id,
                status: 'ASSIGNED'
            }
        })

        await notificationQueue.add('notification', {
            doctorId: selected.id,
            caseId
        })

        console.log(`✅ Case ${caseId} assigned to Dr. ${selected.name}`);
    },
    {
        connection: connection,
        concurrency: 2
    }
)
