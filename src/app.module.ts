import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { SetupsModule } from './setups/setups.module';

@Module({
  imports: [PrismaModule, SetupsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
