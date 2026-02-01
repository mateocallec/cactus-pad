import { Module } from '@nestjs/common';
import { PadsService } from './pads.service.js';
import { PadsGateway } from './pads.gateway.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  providers: [PadsService, PadsGateway],
})
export class PadsModule {}
