import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RateLimit, RateLimitGuard } from '../common/rate-limit.guard.js';
import { AiService } from './ai.service.js';
import { ParseSetupDto } from './dto/parse-setup.dto.js';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-setup')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard, RateLimitGuard)
  @RateLimit(10, 60000)
  parseSetup(@Body() parseSetupDto: ParseSetupDto) {
    return this.aiService.parseSetup(parseSetupDto);
  }
}
