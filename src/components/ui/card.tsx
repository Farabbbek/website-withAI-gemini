import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("card-surface rounded-2xl hover:border-[var(--surface-border-strong)] hover:bg-[var(--surface-card-strong)]", className)} {...props} />;
}
