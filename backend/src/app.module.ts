import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { PrismaModule } from './prisma/prisma.module.js';
import { PadsModule } from './pads/pads.module.js';
import { ExpiredPadsCleanupService } from './pads/expired-pads-cleanup.service.js';

@Module({
  imports: [PrismaModule, PadsModule, ScheduleModule.forRoot()],
  providers: [ExpiredPadsCleanupService],
})
export class AppModule {}
