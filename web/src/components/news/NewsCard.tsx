import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Article, formatRelativeTime, formatViews } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { CategoryBadge } from "./CategoryBadge";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Clock, User, Calendar, Flame } from "lucide-react";

interface NewsCardProps {
  article: Article;
  variant?: "large" | "medium" | "small" | "horizontal";
  className?: string;
  lang?: string;
}

export function NewsCard({ article, variant = "medium", className, lang = "ne" }: NewsCardProps) {
  const {
    title,
    titleNe,
    slug,
    excerpt,
    excerptNe,
    category,
    author,
    publishedAt,
    readTime,
    image,
    isTrending,
    views,
  } = article;

  const detailUrl = `/news/${slug}`;

  // 1. LARGE (FEATURED OVERLAY) VARIANT
  if (variant === "large") {
    return (
      <Card
        className={cn(
          "group relative h-[450px] md:h-[600px] w-full overflow-hidden border-none rounded-2xl shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1",
          className
        )}
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt={titleNe || title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            priority
          />
          {/* Rich Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        </div>

        {/* Floating Badges */}
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <CategoryBadge category={category} />
            {isTrending && (
            <span className="flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white shadow-lg animate-pulse">
              <Flame className="h-3 w-3 fill-current" />
              <span>{lang === "ne" ? "ट्रेन्डिङ" : "Trending"}</span>
            </span>
          )}
        </div>

        {/* Content Section */}
        <CardContent className="absolute bottom-0 left-0 right-0 z-10 p-6 md:p-8 flex flex-col justify-end text-white">
          <Link href={detailUrl} className="group-hover:underline">
            <h2 className="text-2xl md:text-4xl font-bold font-nepali leading-snug tracking-tight text-white line-clamp-2 drop-shadow-md">
              {lang === "ne" ? titleNe : title}
            </h2>
            {lang === "ne" && title && (
              <h3 className="mt-2 text-sm md:text-base font-medium font-sans text-gray-200 line-clamp-1 opacity-90">
                {title}
              </h3>
            )}
          </Link>

          <p className="mt-4 text-sm md:text-base font-nepali text-gray-300 line-clamp-2 md:line-clamp-3 opacity-90 max-w-3xl">
            {lang === "ne" ? excerptNe : excerpt}
          </p>

          {/* Footer Metadata */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs md:text-sm text-gray-300 border-t border-white/10 pt-4">
            <div className="flex items-center gap-1.5">
              <User className="h-4 w-4 text-rose-500" />
              <span className="font-nepali font-semibold">{author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-rose-500" />
              <span>{formatRelativeTime(publishedAt)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-rose-500" />
              <span>{lang === "ne" ? `${readTime} मिनेट पढ्ने समय` : `${readTime} min read`}</span>
            </div>
            <div className="flex items-center gap-1.5 ml-auto">
              <Eye className="h-4 w-4 text-rose-500" />
              <span>{lang === "ne" ? `${formatViews(views)} हेरिएको` : `${formatViews(views)} views`}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // 2. HORIZONTAL VARIANT (Side by Side)
  if (variant === "horizontal") {
    return (
      <Card
        className={cn(
          "group overflow-hidden border border-border/40 bg-card hover:bg-accent/10 transition-all duration-300 shadow-sm hover:shadow-md rounded-2xl",
          className
        )}
      >
        <div className="flex flex-col sm:flex-row h-full">
          {/* Image */}
          <div className="relative w-full sm:w-[40%] min-h-[200px] sm:min-h-full overflow-hidden">
            <Image
              src={image}
              alt={titleNe || title}
              fill
              sizes="(max-width: 640px) 100vw, 40vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Overlay indicators */}
            <div className="absolute top-3 left-3 z-10 flex gap-1">
              <CategoryBadge category={category} />
              {isTrending && (
                <span className="flex items-center gap-0.5 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                  <Flame className="h-2.5 w-2.5 fill-current" />
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 p-5 flex flex-col justify-between">
            <div>
              <Link href={detailUrl} className="group-hover:text-primary transition-colors">
                <h3 className="text-lg md:text-xl font-bold font-nepali leading-snug line-clamp-2 text-foreground">
                  {lang === "ne" ? titleNe : title}
                </h3>
                {lang === "ne" && title && (
                  <h4 className="mt-1 text-xs md:text-sm font-medium font-sans text-muted-foreground line-clamp-1">
                    {title}
                  </h4>
                )}
              </Link>
              <p className="mt-3 text-sm font-nepali text-muted-foreground line-clamp-2">
                {lang === "ne" ? excerptNe : excerpt}
              </p>
            </div>

            {/* Footer Metadata */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground border-t border-border/40 pt-3">
              <span className="font-nepali font-medium flex items-center gap-1">
                <User className="h-3.5 w-3.5 text-primary/70" /> {author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-primary/70" /> {formatRelativeTime(publishedAt)}
              </span>
              <span className="flex items-center gap-1 ml-auto">
                <Eye className="h-3.5 w-3.5 text-primary/70" /> {formatViews(views)}
              </span>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  // 3. SMALL (LIST THUMBNAIL) VARIANT
  if (variant === "small") {
    return (
      <div
        className={cn(
          "group flex gap-4 py-3 border-b border-border/40 last:border-b-0 hover:bg-accent/5 px-2 rounded-xl transition-all duration-200",
          className
        )}
      >
        {/* Small thumbnail */}
        <div className="relative h-20 w-20 md:h-24 md:w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
          <Image
            src={image}
            alt={titleNe || title}
            fill
            sizes="96px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between flex-1 min-w-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-[10px] font-bold font-nepali px-1.5 py-0.5 rounded"
                style={{ backgroundColor: category.bgColor, color: category.color }}
              >
                {category.nameNe}
              </span>
              {isTrending && (
                <span className="text-[10px] text-rose-600 font-semibold flex items-center gap-0.5">
                  <Flame className="h-3 w-3 fill-current" />
                  {lang === "ne" ? "ट्रेन्डिङ" : "Trending"}
                </span>
              )}
            </div>
            <Link href={detailUrl} className="group-hover:text-primary transition-colors">
              <h4 className="text-sm md:text-base font-bold font-nepali leading-snug line-clamp-2 text-foreground">
                {lang === "ne" ? titleNe : title}
              </h4>
            </Link>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-muted-foreground mt-1">
            <span className="font-nepali">{author}</span>
            <span>•</span>
            <span>{formatRelativeTime(publishedAt)}</span>
          </div>
        </div>
      </div>
    );
  }

  // 4. MEDIUM (STANDARD GRID) VARIANT (Default)
  return (
    <Card
      className={cn(
        "group overflow-hidden border border-border/40 bg-card hover:bg-accent/5 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 rounded-2xl flex flex-col h-full",
        className
      )}
    >
      {/* Card Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <Image
          src={image}
          alt={titleNe || title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Category floating badge */}
        <div className="absolute top-3 left-3 z-10 flex gap-1">
          <CategoryBadge category={category} />
          {isTrending && (
            <span className="flex items-center gap-0.5 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
              <Flame className="h-2.5 w-2.5 fill-current" />
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <CardContent className="p-5 flex flex-col justify-between flex-1">
        <div className="space-y-2">
          <Link href={detailUrl} className="group-hover:text-primary transition-colors">
            <h3 className="text-lg font-bold font-nepali leading-snug text-foreground line-clamp-2">
              {lang === "ne" ? titleNe : title}
            </h3>
            {lang === "ne" && title && (
              <h4 className="text-xs font-sans font-medium text-muted-foreground line-clamp-1 mt-0.5">
                {title}
              </h4>
            )}
          </Link>
          <p className="text-sm font-nepali text-muted-foreground line-clamp-2">
            {lang === "ne" ? excerptNe : excerpt}
          </p>
        </div>

        {/* Card Footer Metadata */}
        <div className="mt-5 flex items-center justify-between border-t border-border/40 pt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1 font-nepali">
            <User className="h-3.5 w-3.5 text-primary/70" />
            <span>{author}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-primary/70" />
              <span>{formatRelativeTime(publishedAt)}</span>
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5 text-primary/70" />
              <span>{formatViews(views)}</span>
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
