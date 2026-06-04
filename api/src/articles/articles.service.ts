import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { Prisma } from '@prisma/client';

const articleInclude = {
  category: true,
  author: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
};

@Injectable()
export class ArticlesService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: {
    page?: number;
    limit?: number;
    categoryId?: string;
    search?: string;
    isFeatured?: boolean;
    isBreaking?: boolean;
    isTrending?: boolean;
  }) {
    const { page = 1, limit = 10, categoryId, search, isFeatured, isBreaking, isTrending } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.ArticleWhereInput = {};
    if (categoryId) where.categoryId = categoryId;
    if (isFeatured !== undefined) where.isFeatured = isFeatured;
    if (isBreaking !== undefined) where.isBreaking = isBreaking;
    if (isTrending !== undefined) where.isTrending = isTrending;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { titleNe: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.article.findMany({
        where,
        include: articleInclude,
        orderBy: { publishedAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.article.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(slug: string) {
    const article = await this.prisma.article.findUnique({
      where: { slug },
      include: articleInclude,
    });
    if (!article) throw new NotFoundException(`Article "${slug}" not found`);
    // Increment view count
    await this.prisma.article.update({
      where: { id: article.id },
      data: { views: { increment: 1 } },
    });
    return article;
  }

  async create(createArticleDto: CreateArticleDto, authorId: string) {
    const existing = await this.prisma.article.findUnique({
      where: { slug: createArticleDto.slug },
    });
    if (existing) throw new ConflictException('Article with this slug already exists');

    return this.prisma.article.create({
      data: {
        ...createArticleDto,
        authorId,
        publishedAt: createArticleDto.publishedAt
          ? new Date(createArticleDto.publishedAt)
          : new Date(),
      },
      include: articleInclude,
    });
  }

  async update(id: string, updateArticleDto: UpdateArticleDto) {
    const article = await this.prisma.article.findUnique({ where: { id } });
    if (!article) throw new NotFoundException(`Article "${id}" not found`);

    return this.prisma.article.update({
      where: { id },
      data: {
        ...updateArticleDto,
        publishedAt: updateArticleDto.publishedAt
          ? new Date(updateArticleDto.publishedAt)
          : undefined,
      },
      include: articleInclude,
    });
  }

  async remove(id: string) {
    const article = await this.prisma.article.findUnique({ where: { id } });
    if (!article) throw new NotFoundException(`Article "${id}" not found`);
    return this.prisma.article.delete({ where: { id } });
  }
}
