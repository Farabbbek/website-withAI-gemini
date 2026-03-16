"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/constants";

type NavItem = {
  name: string;
  link: string;
};

export function Navbar({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:px-6">
      <motion.div
        initial={false}
        animate={{
          width: scrolled ? "min(980px, 96vw)" : "min(1100px, 98vw)",
        }}
        transition={{ type: "spring", stiffness: 220, damping: 28 }}
        className={cn(
          "rounded-3xl border backdrop-blur-2xl",
          scrolled
            ? "border-[color:rgba(214,223,235,0.15)] bg-[rgba(18,25,37,0.72)] shadow-[0_18px_48px_rgba(4,10,20,0.34)]"
            : "border-[color:rgba(214,223,235,0.12)] bg-[rgba(18,25,37,0.52)]",
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function NavBody({ children }: { children: React.ReactNode }) {
  return <div className="hidden h-16 items-center justify-between px-5 md:flex">{children}</div>;
}

export function NavItems({ items }: { items: NavItem[] }) {
  return (
    <nav className="flex items-center gap-6 text-sm text-[var(--text-muted)]">
      {items.map((item) => (
        <Link key={item.link} href={item.link} className="transition-colors hover:text-[var(--text)]">
          {item.name}
        </Link>
      ))}
    </nav>
  );
}

export function MobileNav({ children }: { children: React.ReactNode }) {
  return <div className="md:hidden">{children}</div>;
}

export function NavbarLogo() {
  return (
    <Link href="/" className="text-base font-semibold tracking-tight text-[var(--text)]">
      {siteConfig.name}
    </Link>
  );
}

export function NavbarButton({
  children,
  variant = "primary",
  className,
  href,
  onClick,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  href?: string;
  onClick?: () => void;
}) {
  const styles = cn(
    "inline-flex h-10 items-center justify-center rounded-full px-4 text-sm font-semibold transition-all",
    variant === "primary"
      ? "bg-[var(--accent)] text-[#041312] hover:bg-[var(--accent-soft)]"
      : "border border-[color:rgba(214,223,235,0.16)] bg-white/[0.04] text-[var(--text)] hover:bg-white/[0.08]",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={styles} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} onClick={onClick} type="button">
      {children}
    </button>
  );
}

export function MobileNavHeader({ children }: { children: React.ReactNode }) {
  return <div className="flex h-16 items-center justify-between px-4">{children}</div>;
}

export function MobileNavToggle({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative h-10 w-10 rounded-full border border-[color:rgba(214,223,235,0.16)] bg-white/[0.04]"
      aria-label="Toggle menu"
    >
      <span
        className={cn(
          "absolute left-1/2 top-[42%] block h-0.5 w-4 -translate-x-1/2 bg-[var(--text)] transition",
          isOpen && "top-1/2 rotate-45",
        )}
      />
      <span
        className={cn(
          "absolute left-1/2 top-[58%] block h-0.5 w-4 -translate-x-1/2 bg-[var(--text)] transition",
          isOpen && "top-1/2 -rotate-45",
        )}
      />
    </button>
  );
}

export function MobileNavMenu({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            className="fixed inset-0 z-40 bg-[#08101a]/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative z-50 border-t border-[color:rgba(214,223,235,0.12)] bg-[rgba(14,20,31,0.96)] px-4 pb-5 pt-2"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-4">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
