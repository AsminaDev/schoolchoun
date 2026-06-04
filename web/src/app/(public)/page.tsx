"use client";

import React, { useEffect, useState } from "react";
import {
  MOCK_ARTICLES,
  MOCK_NOTICES,
  CATEGORIES as MOCK_CATEGORIES,
} from "@/lib/mock-data";
import { fetchArticles, fetchNotices, fetchCategories, fetchAds } from "@/lib/api";
import BreakingTicker from "@/components/news/BreakingTicker";
import HeroSlider from "@/components/news/HeroSlider";
import { NewsCard } from "@/components/news/NewsCard";
import { NoticeList } from "@/components/notices/NoticeList";
import { BannerAd } from "@/components/ads/BannerAd";
import AdBackButton from "@/components/ads/AdBackButton";
import { SidebarAd } from "@/components/ads/SidebarAd";
import {
  Flame,
  Calendar,
  CloudSun,
  Mail,
  ChevronRight,
  TrendingUp,
  FileText,
  Volume2,
  Video,
  Image as ImageIcon,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { lang } = useLanguage();
  const [realArticles, setRealArticles] = useState([]);
  const [realNotices, setRealNotices] = useState([]);
  const [realCategories, setRealCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [articlesRes, noticesRes, categoriesRes] = await Promise.all([
          fetchArticles({ limit: 20 }),
          fetchNotices({ limit: 5 }),
          fetchCategories(),
        ]);
        setRealArticles(articlesRes?.data || []);
        setRealNotices(noticesRes?.data || []);
        setRealCategories(categoriesRes || []);
      } catch {
        // API unavailable — using mock data
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const articlesToUse = realArticles.length > 0 ? realArticles : MOCK_ARTICLES;
  const noticesToUse = realNotices.length > 0 ? realNotices : MOCK_NOTICES;
  const categoriesToUse = realCategories.length > 0 ? realCategories : MOCK_CATEGORIES;

  // Filter and sort data for different sections
  const featuredArticles = articlesToUse.filter((a: any) => a.isFeatured || a.id === "3" || a.id === 3); // Fallback to id 3 for mock
  const latestArticles = [...articlesToUse].sort(
    (a: any, b: any) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  const trendingArticles = [...articlesToUse]
    .sort((a: any, b: any) => b.views - a.views)
    .slice(0, 5);

  // Video reels mockup data
  const mockReels = [
    {
      id: "r1",
      titleNe: "झापाका विभिन्न ठाउँमा बाढीको प्रत्यक्ष रिपोर्टिङ",
      titleEn: "Live Reporting from Flood-Prone Areas in Jhapa",
      views: "24K",
      duration: "1:24",
      image: "https://images.unsplash.com/photo-1561484930-974b10b0a109?w=400&q=80",
    },
    {
      id: "r2",
      titleNe: "झापा गोल्डकपको अन्तिम तयारी र खेलाडीहरूको भनाइ",
      titleEn: "Final Preparations for Jhapa Gold Cup & Player Interviews",
      views: "18K",
      duration: "2:10",
      image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&q=80",
    },
    {
      id: "r3",
      titleNe: "विर्तामोड नगरपालिकाको डिजिटल प्रशासनिक सेवा",
      titleEn: "Digital Administrative Services in Birtamod Municipality",
      views: "12K",
      duration: "3:05",
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&q=80",
    },
    {
      id: "r4",
      titleNe: "नेपाली चलचित्र 'पहाड'का निर्देशक र कलाकारसँग विशेष अन्तर्वार्ता",
      titleEn: "Special Interview with Director & Cast of Nepali Film 'Pahad'",
      views: "35K",
      duration: "4:15",
      image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80",
    },
  ];

  // Photo gallery mockup data
  const mockPhotos = [
    {
      id: "p1",
      titleNe: "झापाको रमणीय चिया बगानहरू",
      titleEn: "Scenic Tea Gardens of Jhapa",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
    },
    {
      id: "p2",
      titleNe: "मेची नदीको पुलबाट देखिएको सूर्यास्त",
      titleEn: "Sunset View from Mechi River Bridge",
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80",
    },
    {
      id: "p3",
      titleNe: "स्थानीय कृषकहरू अर्गानिक खेतीमा व्यस्त",
      titleEn: "Local Farmers Engaged in Organic Farming",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80",
    },
  ];

  return (
    <div className="space-y-8">
      {/* 1. Breaking News Ticker */}
      <div className="w-full">
        <BreakingTicker />
      </div>

      {/* Main Grid Wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* 2. Hero Section: Slider (Left 8 cols) + Side List (Right 4 cols) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <HeroSlider articles={featuredArticles} />
          </div>
          
          {/* Top News Sidebar Column */}
          <div className="lg:col-span-4">
            <div className="bg-card/80 backdrop-blur-md border border-border/70 rounded-2xl p-5 shadow-lg shadow-black/5">
              <div className="flex items-center gap-3 pb-4 border-b border-border/60">
                <span className="h-8 w-1.5 rounded-full bg-gradient-to-b from-primary to-primary/40 shrink-0" />
                <Flame className="h-5 w-5 text-primary shrink-0" />
                <h3 className="text-lg font-bold font-nepali text-foreground">
                  {lang === "ne" ? "ताजा समाचार" : "Latest News"}
                </h3>
              </div>
              
              <div className="divide-y divide-border/60">
                {latestArticles.slice(0, 3).map((article) => (
                  <div key={article.id} className="group py-4 last:pb-0">
                    <span
                      className="text-[9px] font-bold px-1.5 py-0.5 rounded font-nepali"
                      style={{ backgroundColor: article.category.bgColor, color: article.category.color }}
                    >
                      {lang === "ne" ? article.category.nameNe : article.category.name}
                    </span>
                    <Link href={`/news/${article.slug}`} className="block mt-1.5 group-hover:text-primary transition-colors">
                      <h4 className="text-sm sm:text-base font-bold font-nepali line-clamp-2 leading-snug">
                        {lang === "ne" ? article.titleNe : article.title}
                      </h4>
                      {lang === "ne" && (
                        <h5 className="text-[11px] font-medium text-muted-foreground line-clamp-1 font-sans mt-0.5">
                          {article.title}
                        </h5>
                      )}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Header Banner Ad Unit */}
        <AdBackButton slot="Top Banner" />

        {/* 4. Latest News Grid (Standard 3 Columns) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-6 w-1.5 bg-primary rounded-full shrink-0" />
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold font-nepali truncate">
                {lang === "ne" ? "मुख्य समाचार" : "Top Headlines"}
              </h2>
            </div>
            <Link href="/news" className="shrink-0 text-xs sm:text-sm font-semibold text-primary hover:underline flex items-center gap-1 font-nepali">
              {lang === "ne" ? "सबै हेर्नुहोस्" : "View All"}
              <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.slice(0, 3).map((article) => (
              <NewsCard key={article.id} article={article} variant="medium" lang={lang} />
            ))}
          </div>
        </section>

        {/* 5. Split Section: Main Content (Left 8 cols) + Info Widgets (Right 4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Categories and Notices */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Category Blocks */}
            <section className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="h-6 w-1.5 bg-primary rounded-full" />
                <h2 className="text-xl md:text-2xl font-bold font-nepali">
                  {lang === "ne" ? "श्रेणीहरू" : "Featured Categories"}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categoriesToUse.slice(0, 4).map((cat: any) => {
                  const catArticles = articlesToUse.filter((a: any) => a.category?.id === cat.id);
                  if (catArticles.length === 0) return null;
                  
                  const mainCatArticle = catArticles[0];
                  const sideCatArticles = catArticles.slice(1);

                  return (
                    <div
                      key={cat.id}
                      className="border border-border/40 rounded-2xl p-5 bg-card flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-shadow"
                    >
                      {/* Section Header */}
                      <div className="flex items-center justify-between border-b border-border/40 pb-3">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-bold font-nepali"
                          style={{ backgroundColor: cat.bgColor, color: cat.color }}
                        >
                          {lang === "ne" ? cat.nameNe : cat.name}
                        </span>
                        <Link
                          href={`/category/${cat.slug}`}
                          className="text-xs font-semibold text-primary hover:underline font-nepali"
                        >
                          {lang === "ne" ? "थप +" : "More +"}
                        </Link>
                      </div>

                      {/* Top Article Card */}
                      <div className="group">
                        <Link href={`/news/${mainCatArticle.slug}`} className="block">
                          <h3 className="text-base font-bold font-nepali leading-snug group-hover:text-primary transition-colors line-clamp-2">
                            {lang === "ne" ? mainCatArticle.titleNe : mainCatArticle.title}
                          </h3>
                          <p className="mt-2 text-xs font-nepali text-muted-foreground line-clamp-2">
                            {lang === "ne" ? mainCatArticle.excerptNe : mainCatArticle.excerpt}
                          </p>
                        </Link>
                      </div>

                      {/* Small list articles */}
                      {sideCatArticles.length > 0 && (
                        <div className="divide-y divide-border/40 border-t border-border/40 pt-3 space-y-2">
                          {sideCatArticles.map((article) => (
                            <Link
                              key={article.id}
                              href={`/news/${article.slug}`}
                              className="block pt-2 first:pt-0 hover:text-primary transition-colors text-sm font-nepali line-clamp-1"
                            >
                              • {lang === "ne" ? article.titleNe : article.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* In-Between Banner Ad Unit */}
            <BannerAd slot="Middle Banner" />

            {/* Public Notices section */}
            <section className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="h-6 w-6 text-primary shrink-0" />
                  <h2 className="text-xl md:text-2xl font-bold font-nepali truncate">
                    {lang === "ne" ? "सूचना र बोलपत्र" : "Notices & Tenders"}
                  </h2>
                </div>
                <Link href="/notices" className="shrink-0 text-xs sm:text-sm font-semibold text-primary hover:underline flex items-center gap-1 font-nepali">
                  {lang === "ne" ? "सबै हेर्नुहोस्" : "View All"}
                  <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Link>
              </div>
              <NoticeList notices={noticesToUse} limit={4} lang={lang} />
            </section>

          </div>

          {/* Right Column: Trending Sidebar + Local Widgets */}
          <aside className="lg:col-span-4 space-y-8">
            
            {/* Local Info Widget (Weather + Nepali Calendar) */}
            <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-card border border-border/40 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border/40">
                <div className="flex items-center gap-2">
                  <CloudSun className="h-5 w-5 text-rose-500" />
                  <h3 className="text-sm font-bold font-nepali text-foreground">{lang === "ne" ? "झापा अपडेट" : "Jhapa Update"}</h3>
                </div>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 font-bold px-2 py-0.5 rounded-full font-nepali">
                  {lang === "ne" ? "प्रत्यक्ष" : "Live"}
                </span>
              </div>

              {/* Weather info */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-extrabold text-foreground tracking-tight">२८°C</div>
                  <div className="text-xs text-muted-foreground font-nepali">{lang === "ne" ? "सामान्य वर्षा" : "Light Rain"}</div>
                  <div className="text-[10px] text-muted-foreground font-sans">{lang === "ne" ? "विराटनगर विमानस्थल" : "Biratnagar Airport"}</div>
                </div>
                <CloudSun className="h-12 w-12 text-amber-500 drop-shadow-md animate-bounce" style={{ animationDuration: "3s" }} />
              </div>

              {/* Nepali Calendar */}
              <div className="bg-card/60 border border-border/20 rounded-xl p-3 flex items-center gap-3">
                <Calendar className="h-8 w-8 text-primary shrink-0" />
                <div>
                  {lang === "ne" ? (
                    <div className="text-sm font-bold font-nepali text-foreground">२०८३ जेठ २१ गते, बुधबार</div>
                  ) : (
                    <div className="text-sm font-bold font-sans text-foreground">June 3, 2026 • Wed</div>
                  )}
                </div>
              </div>
            </div>

            {/* Trending Articles Sidebar */}
            <div className="bg-card border border-border/40 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-border/40">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h3 className="text-base font-bold font-nepali text-foreground">
                  {lang === "ne" ? "लोकप्रिय समाचार" : "Trending"}
                </h3>
              </div>

              <div className="space-y-4">
                {trendingArticles.map((article, idx) => (
                  <div key={article.id} className="flex gap-3 group items-start">
                    <span className="text-2xl font-extrabold text-muted-foreground/35 group-hover:text-primary transition-colors shrink-0 w-6 text-center font-sans">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <Link href={`/news/${article.slug}`} className="group-hover:text-primary transition-colors">
                        <h4 className="text-sm font-bold font-nepali line-clamp-2 leading-snug">
                          {lang === "ne" ? article.titleNe : article.title}
                        </h4>
                        <p className="text-[11px] font-sans text-muted-foreground mt-0.5">
                          {article.views.toLocaleString()} {lang === "ne" ? "हेरिएको" : "views"}
                        </p>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar Ad Spot */}
            <SidebarAd slot="Sidebar Square" />

            {/* Newsletter Subscription Widget */}
            <div className="bg-gradient-to-br from-secondary/5 to-primary/5 border border-border/40 rounded-2xl p-5 space-y-4 text-center">
              <div className="flex justify-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Mail className="h-6 w-6" />
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold font-nepali text-foreground">{lang === "ne" ? "समाचार पत्र" : "Newsletter"}</h3>
                <p className="text-xs font-nepali text-muted-foreground leading-relaxed">
                  {lang === "ne" ? "झापाका नवीनतम समाचारहरू सिधै तपाईंको इमेलमा प्राप्त गर्नुहोस्।" : "Get the latest news from Jhapa delivered straight to your email."}
                </p>
              </div>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
                <input
                  type="email"
                  placeholder={lang === "ne" ? "तपाईंको इमेल" : "Your email"}
                  className="w-full text-xs font-sans px-3 py-2 border border-border/40 rounded-xl bg-card text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/95 text-white py-2 rounded-xl text-xs font-bold font-nepali transition-all"
                >
                  {lang === "ne" ? "सदस्य बन्नुहोस्" : "Subscribe"}
                </button>
              </form>
            </div>

          </aside>

        </div>

        {/* 6. Video Reels Section (Premium look) */}
        <section className="space-y-4 border-t border-border/40 pt-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Video className="h-5 w-5 text-primary" />
              <h2 className="text-xl md:text-2xl font-bold font-nepali">
                {lang === "ne" ? "भिडियो रिपोर्टहरू" : "Video Stories"}
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockReels.map((reel) => (
              <div
                key={reel.id}
                className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card shadow-sm hover:shadow-lg transition-all duration-300 aspect-[9/14] flex flex-col justify-end"
              >
                {/* Background Image / Thumbnail */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={reel.image}
                    alt={reel.titleNe}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                </div>

                {/* Duration Badge */}
                <span className="absolute top-3 right-3 bg-black/60 backdrop-blur text-[10px] text-white px-2 py-0.5 rounded font-sans font-bold">
                  {reel.duration}
                </span>

                {/* Content */}
                <div className="relative z-10 p-4 space-y-2 text-white">
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-300 font-sans">
                    <Video className="h-3.5 w-3.5 text-primary fill-primary/20 shrink-0" />
                    <span>{reel.views} {lang === "ne" ? "हेरिएको" : "views"}</span>
                  </div>
                  <h4 className="text-sm font-bold font-nepali leading-snug line-clamp-2 text-white drop-shadow">
                    {lang === "ne" ? reel.titleNe : reel.titleEn}
                  </h4>
                  <p className="text-[11px] font-sans text-gray-300 line-clamp-1 opacity-80">
                    {lang === "ne" ? reel.titleEn : reel.titleNe}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Photo Gallery Strip */}
        <section className="space-y-4 border-t border-border/40 pt-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-primary" />
              <h2 className="text-xl md:text-2xl font-bold font-nepali">
                {lang === "ne" ? "तस्वीरमा झापा" : "Jhapa in Pictures"}
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockPhotos.map((photo) => (
              <div
                key={photo.id}
                className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card aspect-[16/10]"
              >
                <img
                  src={photo.image}
                  alt={lang === "ne" ? photo.titleNe : (photo as any).titleEn || photo.titleNe}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4" />
                <div className="absolute bottom-0 left-0 right-0 p-4 z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-sm font-bold font-nepali text-white text-shadow line-clamp-1">
                    {lang === "ne" ? photo.titleNe : (photo as any).titleEn || photo.titleNe}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Bottom Banner Ad Unit */}
        <div className="pt-4 pb-8">
          <BannerAd slot="Footer Banner" />
        </div>

      </div>
    </div>
  );
}
