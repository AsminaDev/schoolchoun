import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAdDto } from './dto/create-ad.dto';
import { UpdateAdDto } from './dto/update-ad.dto';

@Injectable()
export class AdsService {
  constructor(private prisma: PrismaService) {}

  findAll(query: { placement?: string; activeOnly?: boolean }) {
    const { placement, activeOnly } = query;
    const where: any = {};
    if (placement) where.placement = placement;
    if (activeOnly) {
      const now = new Date();
      where.isActive = true;
      where.startDate = { lte: now };
      where.endDate = { gte: now };
    }
    
    return this.prisma.advertisement.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const ad = await this.prisma.advertisement.findUnique({ where: { id } });
    if (!ad) throw new NotFoundException(`Ad "${id}" not found`);
    return ad;
  }

  create(createAdDto: CreateAdDto) {
    return this.prisma.advertisement.create({
      data: {
        ...createAdDto,
        startDate: new Date(createAdDto.startDate),
        endDate: new Date(createAdDto.endDate),
      },
    });
  }

  async update(id: string, updateAdDto: UpdateAdDto) {
    const ad = await this.prisma.advertisement.findUnique({ where: { id } });
    if (!ad) throw new NotFoundException(`Ad "${id}" not found`);
    return this.prisma.advertisement.update({
      where: { id },
      data: {
        ...updateAdDto,
        startDate: updateAdDto.startDate ? new Date(updateAdDto.startDate) : undefined,
        endDate: updateAdDto.endDate ? new Date(updateAdDto.endDate) : undefined,
      },
    });
  }

  async remove(id: string) {
    const ad = await this.prisma.advertisement.findUnique({ where: { id } });
    if (!ad) throw new NotFoundException(`Ad "${id}" not found`);
    return this.prisma.advertisement.delete({ where: { id } });
  }

  async recordClick(id: string) {
    return this.prisma.advertisement.update({
      where: { id },
      data: { clicks: { increment: 1 } },
    });
  }

  async recordView(id: string) {
    return this.prisma.advertisement.update({
      where: { id },
      data: { views: { increment: 1 } },
    });
  }
}
