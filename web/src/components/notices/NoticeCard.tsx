import React from "react";
import { Notice } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, AlertTriangle, Download, CalendarClock, Gavel, Building2, UserCircle } from "lucide-react";

interface NoticeCardProps {
  notice: Notice;
  className?: string;
  lang?: string;
}

export function NoticeCard({ notice, className, lang = "ne" }: NoticeCardProps) {
  const { title, titleNe, type, publishedAt, expiresAt, priority, pdfUrl } = notice;

  const typeConfig = {
    emergency: {
      label: lang === "ne" ? "आपतकालीन" : "Emergency",
      colorClass: "bg-rose-500/10 text-rose-600 border-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400",
      icon: <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0" />,
    },
    tender: {
      label: lang === "ne" ? "बोलपत्र" : "Tender",
      colorClass: "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400",
      icon: <Gavel className="h-4 w-4 text-amber-500 shrink-0" />,
    },
    government: {
      label: lang === "ne" ? "सरकारी" : "Government",
      colorClass: "bg-blue-500/10 text-blue-600 border-blue-500/20 dark:bg-blue-500/20 dark:text-blue-400",
      icon: <Building2 className="h-4 w-4 text-blue-500 shrink-0" />,
    },
    public: {
      label: lang === "ne" ? "सार्वजनिक" : "Public",
      colorClass: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400",
      icon: <UserCircle className="h-4 w-4 text-emerald-500 shrink-0" />,
    },
  };

  const priorityConfig = {
    high: "bg-red-500 text-white dark:bg-red-600",
    medium: "bg-amber-500 text-white dark:bg-amber-600",
    low: "bg-slate-500 text-white dark:bg-slate-600",
  };

  const currentType = typeConfig[type] || typeConfig.public;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("ne-NP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatDateEn = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Card
      className={cn(
        "group overflow-hidden border border-border/40 bg-card/60 backdrop-blur-md transition-all duration-300 hover:shadow-md hover:border-primary/20",
        type === "emergency" && "border-rose-500/30 bg-rose-500/5",
        className
      )}
    >
      <CardContent className="p-5 flex flex-col justify-between h-full space-y-4">
        {/* Header tags */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className={cn("flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-semibold font-nepali", currentType.colorClass)}>
              {currentType.icon}
              <span>{currentType.label}</span>
            </span>
            {priority === "high" && (
              <Badge variant="destructive" className="text-[10px] uppercase tracking-wider py-0 px-2 font-sans animate-pulse">
                Urgent
              </Badge>
            )}
          </div>

          <span className="text-xs text-muted-foreground font-sans flex items-center gap-1">
            <CalendarClock className="h-3.5 w-3.5" />
            <span>{lang === "ne" ? `सकिने: ${formatDate(expiresAt)}` : `Expires: ${formatDateEn(expiresAt)}`}</span>
          </span>
        </div>

        {/* Content */}
        <div className="space-y-2 flex-1">
          <h4 className="text-base md:text-lg font-bold font-nepali leading-snug text-foreground group-hover:text-primary transition-colors">
            {lang === "ne" ? titleNe : title}
          </h4>
          {lang === "ne" && title && (
            <p className="text-xs md:text-sm font-sans font-medium text-muted-foreground line-clamp-1">
              {title}
            </p>
          )}
        </div>

        {/* Footer info & action */}
        <div className="flex items-center justify-between border-t border-border/40 pt-3 text-xs text-muted-foreground flex-wrap gap-2">
          <div>
            {lang === "ne" ? (
              <div className="font-nepali">प्रकाशित: {formatDate(publishedAt)}</div>
            ) : (
              <div className="text-xs font-sans text-muted-foreground">Published: {formatDateEn(publishedAt)}</div>
            )}
          </div>

          {pdfUrl ? (
            <a
              href={pdfUrl}
              className="inline-flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white px-3 py-1.5 rounded-lg text-xs font-semibold font-nepali transition-all duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{lang === "ne" ? "डाउनलोड (PDF)" : "Download PDF"}</span>
            </a>
          ) : (
            <span className="text-[11px] italic font-nepali opacity-60">
              {lang === "ne" ? "संलग्न फाइल छैन" : "No attachment"}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
