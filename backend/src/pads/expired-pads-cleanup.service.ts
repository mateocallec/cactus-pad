import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ExpiredPadsCleanupService {
  private readonly logger = new Logger(ExpiredPadsCleanupService.name);

  constructor(private readonly prisma: PrismaService) {}

  // Cron each hour
  @Cron(CronExpression.EVERY_HOUR)
  async handleExpiredPads() {
    const now = new Date();

    const deleted = await this.prisma.pad.deleteMany({
      where: { expiresAt: { lt: now } },
    });

    if (deleted.count > 0) {
      this.logger.log(`Deleted ${deleted.count} expired pads`);
    }
  }
}
