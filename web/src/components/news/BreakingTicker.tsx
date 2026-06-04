"use client";

import { useEffect, useRef } from "react";
import { Zap } from "lucide-react";
import { BREAKING_NEWS_EN, BREAKING_NEWS_NE } from "@/lib/mock-data";
import { useLanguage } from "@/context/LanguageContext";

export default function BreakingTicker() {
  const { lang } = useLanguage();
  const tickerRef = useRef<HTMLDivElement>(null);
  const items = lang === "ne" ? BREAKING_NEWS_NE : BREAKING_NEWS_EN;

  return (
    <div className="w-full bg-primary overflow-hidden py-2.5 flex items-center gap-0">
      {/* Label */}
      <div className="shrink-0 flex items-center gap-1.5 bg-white/20 backdrop-blur px-4 py-0.5 mr-4 rounded-r-full text-white font-bold text-sm z-10 font-nepali">
        <Zap className="h-3.5 w-3.5 fill-white" />
        <span className="hidden sm:inline">{lang === "ne" ? "ताजा समाचार" : "Breaking News"}</span>
        <span className="sm:hidden">{lang === "ne" ? "ताजा" : "Breaking"}</span>
      </div>

      {/* Scrolling area */}
      <div className="overflow-hidden flex-1 relative" ref={tickerRef}>
        <div
          className="flex whitespace-nowrap animate-marquee gap-0"
          style={{
            animationDuration: `${items.length * 8}s`,
          }}
        >
          {/* Duplicate for seamless loop */}
          {[...items, ...items].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center text-white text-sm font-medium font-nepali cursor-pointer hover:text-white/80 transition-colors"
            >
              {item}
              <span className="mx-8 text-white/50">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
