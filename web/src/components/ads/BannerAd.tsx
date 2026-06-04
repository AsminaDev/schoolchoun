"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { fetchAds } from "@/lib/api";

interface BannerAdProps {
  slot?: string;
  className?: string;
}

const slotPlacementMap: Record<string, string> = {
  "Top Banner": "HEADER",
  "Header Banner": "HEADER",
  "Middle Banner": "MID_PAGE",
  "Footer Banner": "FOOTER",
  "Bottom Banner": "FOOTER",
};

const isActive = (a: any) => {
  if (!a.isActive) return false;
  const now = new Date();
  const start = a.startDate ? new Date(a.startDate) : null;
  const end = a.endDate ? new Date(a.endDate) : null;
  if (start && start > now) return false;
  if (end && end < now) return false;
  return true;
};

export function BannerAd({ slot = "General Banner", className }: BannerAdProps) {
  const [ad, setAd] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const placement = slotPlacementMap[slot];
    if (!placement) { setLoading(false); return; }
    fetchAds({ placement })
      .then((d) => setAd((Array.isArray(d) ? d : d?.data ?? []).find(isActive) ?? null))
      .catch(() => setAd(null))
      .finally(() => setLoading(false));
  }, [slot]);

  if (loading) return null;

  if (ad) {
    return (
      <a
        href={ad.targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("relative w-full block overflow-hidden rounded-2xl group bg-muted", className)}
      >
        <span className="absolute top-1.5 right-2 z-10 text-[9px] font-semibold text-muted-foreground uppercase tracking-widest bg-background/80 px-2 py-0.5 rounded font-nepali">
          विज्ञापन (AD)
        </span>
        <img
          src={ad.imageUrl}
          alt={ad.title}
          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </a>
    );
  }

  return (
    <div
      className={cn(
        "relative w-full py-6 md:py-8 border-2 border-dashed border-border/60 rounded-2xl bg-muted/30 backdrop-blur-sm flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-300 hover:bg-muted/40 hover:border-primary/20",
        className
      )}
    >
      <span className="absolute top-1.5 right-2 text-[9px] font-semibold text-muted-foreground uppercase tracking-widest bg-accent/40 px-2 py-0.5 rounded font-nepali">
        विज्ञापन (ADVERTISEMENT)
      </span>
      <div className="space-y-1 p-4">
        <p className="text-[10px] text-muted-foreground/80 font-sans">
          Recommended size: 970 × 250 pixels or 728 × 90 pixels
        </p>
      </div>
    </div>
  );
}
