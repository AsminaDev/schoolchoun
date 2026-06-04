import React from "react";
import { Category } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
  category: Category;
  className?: string;
}

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold font-nepali tracking-wide transition-all duration-200 hover:opacity-90",
        className
      )}
      style={{
        backgroundColor: category.bgColor || "#eff6ff",
        color: category.color || "#2563eb",
      }}
    >
      {category.nameNe} <span className="ml-1 text-[10px] opacity-80 font-sans">({category.name})</span>
    </span>
  );
}
