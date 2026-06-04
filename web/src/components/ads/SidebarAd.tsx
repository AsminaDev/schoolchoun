"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { fetchAds } from "@/lib/api";

interface SidebarAdProps {
  slot?: string;
  className?: string;
}

const isActive = (a: any) => {
  if (!a.isActive) return false;
  const now = new Date();
  const start = a.startDate ? new Date(a.startDate) : null;
  const end = a.endDate ? new Date(a.endDate) : null;
  if (start && start > now) return false;
  if (end && end < now) return false;
  return true;
};

export function SidebarAd({ slot = "Sidebar Box", className }: SidebarAdProps) {
  const [ad, setAd] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAds({ placement: "SIDEBAR" })
      .then((d) => setAd((Array.isArray(d) ? d : d?.data ?? []).find(isActive) ?? null))
      .catch(() => setAd(null))
      .finally(() => setLoading(false));
  }, []);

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
        "relative w-full aspect-[300/250] md:h-[300px] border-2 border-dashed border-border/60 rounded-2xl bg-muted/30 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 overflow-hidden transition-all duration-300 hover:bg-muted/40 hover:border-primary/20",
        className
      )}
    >
      <span className="absolute top-1.5 right-2 text-[9px] font-semibold text-muted-foreground uppercase tracking-widest bg-accent/40 px-2 py-0.5 rounded font-nepali">
        विज्ञापन (AD)
      </span>
      <div className="space-y-2">
        <h5 className="text-xs font-bold font-sans text-muted-foreground tracking-wider uppercase">
          Sidebar Ad Space
        </h5>
        <p className="text-sm font-nepali text-muted-foreground font-semibold leading-relaxed">
          विज्ञापनको लागि सम्पर्क गर्नुहोस् <br />
          ({slot})
        </p>
        <p className="text-[10px] text-muted-foreground/80 font-sans">
          Recommended: 300 × 250 or 300 × 600 pixels
        </p>
      </div>
    </div>
  );
}
