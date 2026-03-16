"use client";

import { motion } from "framer-motion";
import { MessageSquareMore, Orbit, Radar, Sparkles } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Unify every conversation stream",
    description:
      "Bring Telegram, WhatsApp, Instagram, and web chat into one clean AI control layer with shared context and lead state.",
    skeleton: <ConversationFlowSkeleton />,
    className: "col-span-1 border-b border-[var(--surface-border)] lg:col-span-4 lg:border-r",
  },
  {
    title: "Qualify leads before handoff",
    description:
      "Guide people through the right questions automatically so your team only sees ready-to-convert conversations.",
    skeleton: <QualificationSkeleton />,
    className: "col-span-1 border-b border-[var(--surface-border)] lg:col-span-2",
  },
  {
    title: "Preview replies and manager context",
    description:
      "Summaries, contact details, intent signals, and suggested follow-ups stay attached to every hot lead.",
    skeleton: <ReplyPreviewSkeleton />,
    className: "col-span-1 border-b border-[var(--surface-border)] lg:col-span-3 lg:border-r lg:border-b-0",
  },
  {
    title: "Route globally across channels",
    description:
      "Distribute conversations to the right inbox, manager, or workflow based on language, intent, and source channel.",
    skeleton: <OrbitalRoutingSkeleton />,
    className: "col-span-1 lg:col-span-3",
  },
];

export function FeaturesShowcaseSection() {
  return (
    <SectionContainer className="py-16 lg:py-24">
      <div className="relative overflow-hidden border border-[var(--surface-border)] bg-[rgba(8,12,19,0.72)]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(103,222,201,0.12),transparent_62%)]" />

        <div className="px-6 py-12 text-center md:px-10 lg:px-14 lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--text-muted)]">Feature Matrix</p>
          <h2 className="mx-auto mt-5 max-w-5xl text-4xl font-light leading-[1.02] tracking-[-0.05em] text-[var(--text)] md:text-6xl lg:text-[78px]">
            Build smarter AI workflows.
            <br />
            One operating layer for capture, qualification, and routing.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-[color:rgba(165,176,194,0.86)] md:text-base">
            Aetheris gives your team a premium interface for orchestrating conversations, enriching lead context,
            and moving the right customer to the right person at the right time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-6">
          {features.map((feature) => (
            <FeatureCard key={feature.title} className={feature.className}>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
              <div className="mt-8 h-full w-full">{feature.skeleton}</div>
            </FeatureCard>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}

function FeatureCard({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("relative overflow-hidden p-6 md:p-8 lg:p-10", className)}>{children}</div>;
}

function FeatureTitle({ children }: { children?: React.ReactNode }) {
  return (
    <p className="max-w-xl text-left text-2xl font-light leading-[1.02] tracking-[-0.04em] text-[var(--text)] md:text-4xl">
      {children}
    </p>
  );
}

function FeatureDescription({ children }: { children?: React.ReactNode }) {
  return (
    <p className="mt-4 max-w-md text-left text-sm leading-7 text-[color:rgba(165,176,194,0.82)] md:text-base">
      {children}
    </p>
  );
}

function ConversationFlowSkeleton() {
  return (
    <div className="relative flex min-h-[18rem] items-center justify-center overflow-hidden">
      <div className="absolute inset-x-0 top-10 mx-auto h-32 w-32 rounded-full bg-[var(--accent)]/12 blur-3xl" />
      <div className="grid w-full max-w-2xl gap-3">
        {[
          "Instagram lead asks for pricing",
          "AI qualifies project size + timeline",
          "Lead routed to sales with summary",
        ].map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: index * 0.12 }}
            className="rounded-2xl border border-[var(--surface-border)] bg-white/[0.04] px-4 py-4 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] bg-white/[0.05] text-[var(--accent)]">
                <MessageSquareMore className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[var(--text)]">{item}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
                  {index === 0 ? "Capture" : index === 1 ? "Qualify" : "Route"}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function QualificationSkeleton() {
  const chips = ["Budget", "Timeline", "Service", "Location", "Urgency"];

  return (
    <div className="relative flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-3xl border border-[var(--surface-border)] bg-white/[0.03] p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--accent)]/12 text-[var(--accent)]">
          <Sparkles className="h-4 w-4" />
        </span>
        <span className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">Lead Signals</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {chips.map((chip, index) => (
          <motion.span
            key={chip}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: index * 0.08 }}
            className="rounded-full border border-[var(--surface-border)] bg-white/[0.05] px-3 py-1.5 text-xs text-[var(--text)]"
          >
            {chip}
          </motion.span>
        ))}
      </div>
      <div className="space-y-3">
        <div className="rounded-2xl border border-[var(--surface-border)] bg-black/20 px-4 py-3 text-sm text-[var(--text)]">
          "What service are you looking for?"
        </div>
        <div className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-3 text-sm text-[var(--text)]">
          AI identifies intent and prepares a structured handoff packet.
        </div>
      </div>
    </div>
  );
}

function ReplyPreviewSkeleton() {
  return (
    <div className="relative min-h-[20rem] overflow-hidden rounded-3xl border border-[var(--surface-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-5">
      <div className="flex items-center justify-between border-b border-[var(--surface-border)] pb-4">
        <div>
          <p className="text-sm font-medium text-[var(--text)]">Manager handoff brief</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">Ready to close</p>
        </div>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-white/[0.05] text-[var(--accent)]">
          <Radar className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-5 space-y-3">
        <div className="rounded-2xl border border-[var(--surface-border)] bg-white/[0.03] p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Conversation summary</p>
          <p className="mt-2 text-sm leading-7 text-[var(--text)]">
            Dental clinic lead requested same-week appointment, shared contact number, and confirmed treatment
            interest.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--surface-border)] bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Intent</p>
            <p className="mt-2 text-sm text-[var(--text)]">High</p>
          </div>
          <div className="rounded-2xl border border-[var(--surface-border)] bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Next action</p>
            <p className="mt-2 text-sm text-[var(--text)]">Call within 15 min</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrbitalRoutingSkeleton() {
  return (
    <div className="relative flex min-h-[20rem] items-center justify-center overflow-hidden rounded-3xl border border-[var(--surface-border)] bg-[radial-gradient(circle_at_center,rgba(103,222,201,0.14),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className="absolute h-48 w-48 rounded-full border border-white/10"
      >
        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_18px_rgba(103,222,201,0.6)]" />
        <span className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[var(--accent-lime)] shadow-[0_0_18px_rgba(155,232,93,0.45)]" />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 26, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className="absolute h-72 w-72 rounded-full border border-white/6"
      >
        <span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--highlight)] shadow-[0_0_20px_rgba(138,183,255,0.5)]" />
        <span className="absolute right-0 top-1/2 h-2 w-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70" />
      </motion.div>

      <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[rgba(10,16,24,0.9)] shadow-[0_0_40px_rgba(103,222,201,0.12)]">
        <Orbit className="h-8 w-8 text-[var(--text)]" />
      </div>
    </div>
  );
}
