"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Eye } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { type Article, formatRelativeTime, formatViews } from "@/lib/mock-data";
import { useLanguage } from "@/context/LanguageContext";

interface HeroSliderProps {
  articles: Article[];
}

export default function HeroSlider({ articles }: HeroSliderProps) {
  const { lang } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % articles.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, articles.length]);

  const prev = () => {
    setCurrent((c) => (c - 1 + articles.length) % articles.length);
    setIsAutoPlaying(false);
  };

  const next = () => {
    setCurrent((c) => (c + 1) % articles.length);
    setIsAutoPlaying(false);
  };

  const article = articles[current];

  return (
    <div
      className="w-full rounded-2xl bg-slate-900 shadow-2xl"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="relative overflow-hidden aspect-[16/9] sm:aspect-[16/9] md:aspect-[16/7] rounded-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <Image
            src={article.image}
            alt={lang === "ne" ? article.titleNe : article.title}
            fill
            className="object-cover"
            priority={current === 0}
            sizes="(max-width: 768px) 100vw, 85vw"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 px-14 sm:px-14 md:px-20 py-6 sm:py-8 md:py-10 flex items-center">
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="space-y-3 max-w-3xl"
            >
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                <span
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white"
                  style={{ backgroundColor: article.category.color }}
                >
                  {lang === "ne" ? article.category.nameNe : article.category.name}
                </span>
                {article.isBreaking && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-primary animate-pulse">
                    ⚡ {lang === "ne" ? "ताजा" : "Breaking"}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-white leading-tight font-nepali line-clamp-3">
                {lang === "ne" ? article.titleNe : article.title}
              </h2>

              {/* Excerpt */}
              <p className="hidden md:block text-sm text-white/80 font-nepali line-clamp-2 max-w-2xl">
                {lang === "ne" ? article.excerptNe : article.excerpt}
              </p>

              {/* Meta + CTA */}
              <div className="flex items-center gap-1 sm:gap-4 pt-1 overflow-hidden">
                <div className="flex items-center gap-1.5 sm:gap-3 text-white/70 text-[11px] sm:text-xs font-medium overflow-hidden">
                  <span className="flex items-center gap-1 shrink-0">
                    <Clock className="h-3 sm:h-3.5 w-3 sm:w-3.5 shrink-0" />
                    <span className="truncate">{formatRelativeTime(article.publishedAt)}</span>
                  </span>
                  <span className="flex items-center gap-1 shrink-0">
                    <Eye className="h-3 sm:h-3.5 w-3 sm:w-3.5 shrink-0" />
                    <span className="truncate">{formatViews(article.views)} {lang === "ne" ? "पाठक" : "readers"}</span>
                  </span>
                </div>
                <Link
                  href={`/news/${article.slug}`}
                  className="ml-auto shrink-0 inline-flex items-center gap-1 sm:gap-2 rounded-xl bg-primary px-3 sm:px-5 py-1.5 sm:py-2.5 text-[11px] sm:text-sm font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 font-nepali whitespace-nowrap"
                >
                  {lang === "ne" ? "पूरा पढ्नुहोस्" : "Read Full"} →
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Prev / Next Controls */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white transition-all backdrop-blur-sm cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white transition-all backdrop-blur-sm cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {articles.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); setIsAutoPlaying(false); }}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              i === current ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      {isAutoPlaying && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20 z-20">
          <motion.div
            key={current}
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 5, ease: "linear" }}
          />
        </div>
      )}
      </div>
    </div>
  );
}
