import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SearchService {
  constructor(private prisma: PrismaService) {}

  async globalSearch(query: string) {
    if (!query) {
      return { articles: [], notices: [] };
    }

    const [articles, notices] = await Promise.all([
      this.prisma.article.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { titleNe: { contains: query, mode: 'insensitive' } },
            { excerpt: { contains: query, mode: 'insensitive' } },
          ],
        },
        take: 10,
        orderBy: { publishedAt: 'desc' },
      }),
      this.prisma.notice.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { titleNe: { contains: query, mode: 'insensitive' } },
          ],
        },
        take: 10,
        orderBy: { publishedAt: 'desc' },
      }),
    ]);

    return { articles, notices };
  }
}
