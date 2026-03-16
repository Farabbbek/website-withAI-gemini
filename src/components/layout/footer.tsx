import Link from "next/link";
import { ArrowRight, Github, Instagram, Linkedin, Slack, Youtube } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export function Footer() {
  const footerColumns = [
    {
      title: "Product",
      links: [
        { label: "Pricing", href: "/pricing" },
        { label: "Demo", href: "/demo" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Use Cases",
      links: [
        { label: "Clinics", href: "/#industries" },
        { label: "Restaurants", href: "/#industries" },
        { label: "Ecommerce", href: "/#industries" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "FAQ", href: "/#faq" },
        { label: "How It Works", href: "/#how-it-works" },
      ],
    },
  ];

  const socials = [
    { href: "#", label: "LinkedIn", icon: Linkedin },
    { href: "#", label: "GitHub", icon: Github },
    { href: "#", label: "YouTube", icon: Youtube },
    { href: "#", label: "Slack", icon: Slack },
    { href: "#", label: "Instagram", icon: Instagram },
  ];

  return (
    <footer className="mt-24 border-t border-[var(--surface-border)] bg-[rgba(10,16,24,0.86)] text-[var(--text)]">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center py-16 text-center md:py-20">
          <h2 className="max-w-4xl text-balance font-[var(--font-space-grotesk)] text-4xl font-semibold tracking-tight md:text-7xl">
            Conversations, meet automation.
          </h2>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-white/15"
          >
            Start building
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-10 border-t border-[var(--surface-border)] py-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <p className="text-4xl font-bold tracking-tight">{siteConfig.name}</p>
            <div className="mt-6 flex items-center gap-4">
              {socials.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--text)] transition hover:border-[var(--surface-border-strong)] hover:text-[var(--accent)]"
                    aria-label={item.label}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="text-base font-semibold">{column.title}</p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-[var(--text-muted)]">
                {column.links.map((link) => (
                  <Link key={link.label} href={link.href} className="transition hover:text-[var(--text)]">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--surface-border)] py-6 text-xs text-[var(--text-muted)]">
          {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
