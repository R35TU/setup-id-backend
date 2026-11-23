import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SetupsModule } from './setups/setups.module';

@Module({
  imports: [SetupsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
