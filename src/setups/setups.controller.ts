import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateSetupDto } from './dto/create-setup.dto.js';
import { UpdateSetupDto } from './dto/update-setup.dto.js';
import { SetupsService } from './setups.service.js';

@Controller('setups')
export class SetupsController {
  constructor(private readonly setupsService: SetupsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createSetupDto: CreateSetupDto) {
    return this.setupsService.create(createSetupDto);
  }

  @Get()
  findAll() {
    return this.setupsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.setupsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSetupDto: UpdateSetupDto,
  ) {
    return this.setupsService.update(id, updateSetupDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.setupsService.remove(id);
  }
}
