import { Module } from '@nestjs/common';
import { CasesService } from './cases.service';
import { CasesController } from './cases.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  providers: [CasesService, PrismaService],
  controllers: [CasesController]
})
export class CasesModule {}
