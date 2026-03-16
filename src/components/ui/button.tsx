import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--accent)] text-[#09111a] shadow-[0_12px_28px_rgba(103,222,201,0.22)] hover:bg-[var(--accent-soft)] focus-visible:ring-[var(--accent)]",
        secondary:
          "border border-[var(--surface-border)] bg-white/5 text-[var(--text)] hover:border-[var(--surface-border-strong)] hover:bg-white/10 focus-visible:ring-[var(--accent)]",
        ghost:
          "text-[var(--text)] hover:bg-white/8 focus-visible:ring-[var(--accent)]",
        outline:
          "border border-[var(--surface-border)] bg-transparent text-[var(--text)] hover:bg-white/8 hover:text-white focus-visible:ring-[var(--accent)]",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
}

export function Button({ className, variant, href, ...props }: ButtonProps) {
  if (href) {
    return (
      <Link href={href} className={cn(buttonVariants({ variant }), className)}>
        {props.children}
      </Link>
    );
  }
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}
