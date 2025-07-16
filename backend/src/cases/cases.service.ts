import { ForbiddenException, Injectable } from '@nestjs/common';
import { Redis } from 'ioredis';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCaseDto } from './dto/cases.dto';
import { triageQueue } from 'src/bullmq/bullmq.config';
import { agent } from 'supertest';

@Injectable()
export class CasesService {
    private redisClient: Redis;

    constructor(private prisma: PrismaService) {
        this.redisClient = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
    }

    async createCase(user: { userId: string, role: string },createCaseDto: CreateCaseDto) {
        const key = `ratelimit:patient:${user.userId}`;

        const exists = await this.redisClient.get(key);
        if (exists) {
            throw new ForbiddenException('Wait for 1 hour before creating another case');
        }

        await this.redisClient.set(key, '1', 'EX', 3600);

        const newCase = await this.prisma.case.create({
            data: {
                patientId: user.userId,
                symptoms: createCaseDto.symptoms,
                title: createCaseDto.title,
                age: createCaseDto.age,
                gender: createCaseDto.gender,
                phone: createCaseDto.phone,
                symArray: createCaseDto.symArr
            }
        })
        const wholeSym = createCaseDto.symArr.join() + ", " + createCaseDto.symptoms + `, Age: ${createCaseDto.age}, Gender: ${createCaseDto.gender}`  
        await triageQueue.add('triage', {
            caseId: newCase.id,
            symptoms: wholeSym
        })

        return newCase;
    }

    async getCasesForDoctor(doctorId: string) {
        return this.prisma.case.findMany({
          where: { doctorId: doctorId },
          orderBy: { createdAt: 'desc' },
        });
      }

    async getCasesByPatient(patientId: string) {
        return this.prisma.case.findMany({
            where: { patientId },
            include: {
            doctor: { select: { name: true, speciality: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
}
}
