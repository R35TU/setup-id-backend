import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import type { Setup } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateSetupDto } from './dto/create-setup.dto.js';
import { UpdateSetupDto } from './dto/update-setup.dto.js';

@Injectable()
export class SetupsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSetupDto: CreateSetupDto): Promise<Setup> {
    const duplicate = await this.prisma.setup.findFirst({
      where: {
        title: {
          equals: createSetupDto.title.trim(),
          mode: 'insensitive',
        },
        owner: {
          equals: createSetupDto.owner.trim(),
          mode: 'insensitive',
        },
      },
    });

    if (duplicate) {
      throw new ConflictException(
        `Setup dengan judul "${createSetupDto.title}" sudah pernah dibuat oleh pemilik "${createSetupDto.owner}"!`,
      );
    }

    return this.prisma.setup.create({
      data: {
        ...createSetupDto,
        isCompleted: createSetupDto.isCompleted ?? true,
      },
    });
  }

  async findAll(): Promise<Setup[]> {
    return this.prisma.setup.findMany({
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number): Promise<Setup> {
    const setup = await this.prisma.setup.findUnique({
      where: { id },
    });

    if (!setup) {
      throw new NotFoundException(`Setup dengan ID ${id} tidak ditemukan.`);
    }

    return setup;
  }

  async update(id: number, updateSetupDto: UpdateSetupDto): Promise<Setup> {
    const existing = await this.prisma.setup.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(
        `Setup dengan ID ${id} tidak ditemukan untuk diperbarui.`,
      );
    }

    return this.prisma.setup.update({
      where: { id },
      data: updateSetupDto,
    });
  }

  async remove(id: number): Promise<{ message: string; deletedSetup: Setup }> {
    const existing = await this.prisma.setup.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(
        `Setup dengan ID ${id} tidak ditemukan untuk dihapus.`,
      );
    }

    const deletedSetup = await this.prisma.setup.delete({
      where: { id },
    });

    return {
      message: `Setup dengan ID ${id} berhasil dihapus.`,
      deletedSetup,
    };
  }
}
