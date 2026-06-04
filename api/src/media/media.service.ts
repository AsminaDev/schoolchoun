import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  async create(file: Express.Multer.File, userId: string) {
    // Determine type
    let type = 'OTHER';
    if (file.mimetype.startsWith('image/')) type = 'IMAGE';
    else if (file.mimetype.startsWith('video/')) type = 'VIDEO';
    else if (file.mimetype === 'application/pdf') type = 'PDF';

    return this.prisma.media.create({
      data: {
        url: `/uploads/${file.filename}`,
        key: file.filename,
        type,
        userId,
      },
    });
  }

  findAll() {
    return this.prisma.media.findMany({
      orderBy: { createdAt: 'desc' },
      include: { uploadedBy: { select: { id: true, name: true } } },
    });
  }

  async findOne(id: string) {
    const media = await this.prisma.media.findUnique({ where: { id } });
    if (!media) throw new NotFoundException(`Media not found`);
    return media;
  }

  async remove(id: string) {
    const media = await this.prisma.media.findUnique({ where: { id } });
    if (!media) throw new NotFoundException(`Media not found`);
    
    // In a real app we'd also delete the file from the filesystem/S3 here
    return this.prisma.media.delete({ where: { id } });
  }
}
