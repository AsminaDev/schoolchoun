"use client";

import React, { useState } from "react";
import { Notice } from "@/lib/mock-data";
import { NoticeCard } from "./NoticeCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, AlertTriangle, Gavel, Building2, UserCircle } from "lucide-react";

interface NoticeListProps {
  notices: Notice[];
  limit?: number;
  className?: string;
  lang?: string;
}

type NoticeFilter = "all" | "emergency" | "tender" | "government" | "public";

export function NoticeList({ notices, limit, className, lang = "ne" }: NoticeListProps) {
  const [activeFilter, setActiveFilter] = useState<NoticeFilter>("all");

  const filterTabs = [
    { id: "all", label: lang === "ne" ? "सबै" : "All", icon: <Layers className="h-4 w-4" /> },
    { id: "emergency", label: lang === "ne" ? "आपतकालीन" : "Emergency", icon: <AlertTriangle className="h-4 w-4" /> },
    { id: "tender", label: lang === "ne" ? "बोलपत्र" : "Tenders", icon: <Gavel className="h-4 w-4" /> },
    { id: "government", label: lang === "ne" ? "सरकारी" : "Government", icon: <Building2 className="h-4 w-4" /> },
    { id: "public", label: lang === "ne" ? "सार्वजनिक" : "Public", icon: <UserCircle className="h-4 w-4" /> },
  ] as const;

  const filteredNotices = notices.filter(
    (notice) => activeFilter === "all" || notice.type === activeFilter
  );

  const displayedNotices = limit ? filteredNotices.slice(0, limit) : filteredNotices;

  return (
    <div className={cn("space-y-6", className)}>
      {/* Dynamic Filter Tabs */}
      <div className="flex items-center gap-1.5 pb-2 border-b border-border/40 overflow-x-auto scrollbar-none">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={cn(
                "relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-300 font-nepali whitespace-nowrap shrink-0",
                isActive
                  ? "text-white bg-primary shadow-sm"
                  : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeNoticeTab"
                  className="absolute inset-0 bg-primary rounded-lg -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Notices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {displayedNotices.length > 0 ? (
            displayedNotices.map((notice, idx) => (
              <motion.div
                key={notice.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <NoticeCard notice={notice} lang={lang} />
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-12 text-center text-muted-foreground bg-accent/5 border border-dashed border-border/40 rounded-2xl font-nepali"
            >
              {lang === "ne" ? "हाल कुनै सूचनाहरू उपलब्ध छैनन्।" : "No notices available for this category."}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
