import { Module } from '@nestjs/common';
import { AiModule } from './ai/ai.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { SetupsModule } from './setups/setups.module.js';

@Module({
  imports: [PrismaModule, AuthModule, AiModule, SetupsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
