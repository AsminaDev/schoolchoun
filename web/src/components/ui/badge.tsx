import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "border-transparent bg-primary text-primary-foreground shadow":
            variant === "default",
          "border-transparent bg-secondary text-secondary-foreground shadow":
            variant === "secondary",
          "border-transparent bg-destructive text-destructive-foreground shadow":
            variant === "destructive",
          "text-foreground border-border bg-background": variant === "outline",
          "border-transparent bg-emerald-500 text-white shadow":
            variant === "success",
          "border-transparent bg-amber-500 text-white shadow":
            variant === "warning",
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };
