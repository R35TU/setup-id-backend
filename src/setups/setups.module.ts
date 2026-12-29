import { Module } from '@nestjs/common';
import { SetupsService } from './setups.service.js';
import { SetupsController } from './setups.controller.js';

@Module({
  controllers: [SetupsController],
  providers: [SetupsService],
})
export class SetupsModule {}
