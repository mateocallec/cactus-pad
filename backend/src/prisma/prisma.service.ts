import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaPg({
      connectionString: `postgresql://${process.env.DB_USER || 'cactus'}:${process.env.DB_PASSWORD || 'cactus'}@${process.env.DB_HOST || 'cactus_db'}:${process.env.DB_PORT || 5432}/${process.env.DB_NAME || 'cactus_pad'}?schema=public`,
    });
    super({ adapter });
  }
}
