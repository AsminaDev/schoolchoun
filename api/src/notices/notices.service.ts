import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNoticeDto } from './dto/create-notice.dto';
import { UpdateNoticeDto } from './dto/update-notice.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class NoticesService {
  constructor(private prisma: PrismaService) {}

  findAll(query: { page?: number; limit?: number; type?: string }) {
    const { page = 1, limit = 10, type } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.NoticeWhereInput = {};
    if (type) where.type = type as any;

    return Promise.all([
      this.prisma.notice.findMany({
        where,
        orderBy: { publishedAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.notice.count({ where }),
    ]).then(([data, total]) => ({
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    }));
  }

  async findOne(id: string) {
    const notice = await this.prisma.notice.findUnique({ where: { id } });
    if (!notice) throw new NotFoundException(`Notice "${id}" not found`);
    return notice;
  }

  create(createNoticeDto: CreateNoticeDto) {
    return this.prisma.notice.create({
      data: {
        ...createNoticeDto,
        publishedAt: createNoticeDto.publishedAt ? new Date(createNoticeDto.publishedAt) : undefined,
        expiresAt: new Date(createNoticeDto.expiresAt),
      },
    });
  }

  async update(id: string, updateNoticeDto: UpdateNoticeDto) {
    const notice = await this.prisma.notice.findUnique({ where: { id } });
    if (!notice) throw new NotFoundException(`Notice "${id}" not found`);
    return this.prisma.notice.update({
      where: { id },
      data: {
        ...updateNoticeDto,
        publishedAt: updateNoticeDto.publishedAt ? new Date(updateNoticeDto.publishedAt) : undefined,
        expiresAt: updateNoticeDto.expiresAt ? new Date(updateNoticeDto.expiresAt) : undefined,
      },
    });
  }

  async remove(id: string) {
    const notice = await this.prisma.notice.findUnique({ where: { id } });
    if (!notice) throw new NotFoundException(`Notice "${id}" not found`);
    return this.prisma.notice.delete({ where: { id } });
  }
}
