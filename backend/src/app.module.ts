import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { CasesModule } from './cases/cases.module';
import { NotificationGateway } from './ws/notification.gateway';

@Module({
  imports: [AuthModule, UsersModule, PrismaModule, CasesModule],
  controllers: [AppController],
  providers: [AppService, NotificationGateway],
  exports: [NotificationGateway]
})
export class AppModule {}
