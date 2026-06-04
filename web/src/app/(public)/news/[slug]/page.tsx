import { Metadata, ResolvingMetadata } from "next";
import { fetchArticles } from "@/lib/api";
import { MOCK_ARTICLES } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Calendar, Eye, Share2, Link as LinkIcon, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BannerAd } from "@/components/ads/BannerAd";
import AdBackButton from "@/components/ads/AdBackButton";

type Props = {
  params: { slug: string };
};

async function getArticleBySlug(slug: string) {
  try {
    const res = await fetchArticles({ limit: 100 });
    const articles = res?.data || [];
    return articles.find((a: any) => a.slug === slug);
  } catch {
    return MOCK_ARTICLES.find((a: any) => a.slug === slug) || null;
  }
}

export async function generateMetadata(
  props: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await props.params;
  const article = await getArticleBySlug(params.slug);

  if (!article) {
    return { title: "Article Not Found | Schoolchoun Jhapa" };
  }

  const title = `${article.titleNe || article.title} | Schoolchoun Jhapa`;
  const description = article.excerpt || article.excerptNe || "Read the latest news on Schoolchoun Jhapa.";
  const previousImages = (await parent).openGraph?.images || [];
  const imageUrl = article.image || "https://schoolchoun-jhapa.com/default-og.png";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://schoolchoun-jhapa.com/news/${article.slug}`,
      siteName: "Schoolchoun Jhapa",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
        ...previousImages,
      ],
      locale: "ne_NP",
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author?.name || "Schoolchoun Reporter"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ArticlePage(props: Props) {
  const params = await props.params;
  const article = await getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": article.titleNe || article.title,
    "image": [article.image],
    "datePublished": article.publishedAt,
    "dateModified": article.updatedAt || article.publishedAt,
    "author": [{
      "@type": "Person",
      "name": article.author?.name || "Schoolchoun Reporter",
    }],
    "publisher": {
      "@type": "Organization",
      "name": "Schoolchoun Jhapa",
      "logo": {
        "@type": "ImageObject",
        "url": "https://schoolchoun-jhapa.com/logo.png"
      }
    },
    "description": article.excerpt || article.excerptNe || "",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://schoolchoun-jhapa.com/news/${article.slug}`
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <AdBackButton slot="Top Banner" />

      {/* Article Header */}
      <header className="space-y-4 max-w-4xl mx-auto">
        {article.category && (
          <Link
            href={`/category/${article.category.slug}`}
            className="inline-block text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider"
            style={{ backgroundColor: article.category.bgColor, color: article.category.color }}
          >
            {article.category.nameNe || article.category.name}
          </Link>
        )}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold font-nepali leading-tight text-foreground">
          {article.titleNe || article.title}
        </h1>
        {article.title && article.titleNe && (
          <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-muted-foreground font-sans leading-snug">
            {article.title}
          </h2>
        )}

        {/* Metadata Strip */}
        <div className="flex flex-wrap items-center gap-4 py-4 border-y border-border/40 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5 font-medium">
            <User className="h-4 w-4" />
            <span>{article.author?.name || "Schoolchoun Reporter"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString("ne-NP")}
            </time>
          </div>
          <div className="flex items-center gap-1.5">
            <Eye className="h-4 w-4" />
            <span>{(article.views || 0).toLocaleString()} views</span>
          </div>

          {/* Social Share Buttons */}
          <div className="ml-auto flex items-center gap-2">
            <button className="h-8 w-8 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center hover:bg-blue-500/20 transition-colors">
              <span className="text-xs font-bold">FB</span>
            </button>
            <button className="h-8 w-8 rounded-full bg-sky-500/10 text-sky-500 flex items-center justify-center hover:bg-sky-500/20 transition-colors">
              <span className="text-xs font-bold">X</span>
            </button>
            <button className="h-8 w-8 rounded-full bg-gray-500/10 text-gray-600 flex items-center justify-center hover:bg-gray-500/20 transition-colors">
              <LinkIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {article.image && (
        <div className="relative aspect-[16/9] w-full max-w-5xl mx-auto rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-md">
          <img
            src={article.image}
            alt={article.titleNe || article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Article Content */}
      <div className="mx-auto max-w-3xl">
        <div className="prose prose-lg dark:prose-invert max-w-none font-nepali leading-relaxed text-foreground/90">
          <div dangerouslySetInnerHTML={{ __html: article.contentNe || article.content || "<p>Content pending...</p>" }} />
        </div>
      </div>

      {/* Post Footer Tags */}
      {article.tags && article.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-6 border-t border-border/40 max-w-4xl mx-auto">
          {article.tags.map((tag: any) => (
            <span key={tag.id} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
              #{tag.nameNe || tag.name}
            </span>
          ))}
        </div>
      )}

      <BannerAd slot="Bottom Banner" />
    </div>
  );
}
