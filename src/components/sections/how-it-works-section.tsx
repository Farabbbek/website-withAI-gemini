import { SectionContainer } from "@/components/layout/section-container";

const steps = [
  "Customer sends a message",
  "AI responds instantly",
  "AI asks qualifying questions",
  "AI captures contact details",
  "Business receives a qualified lead",
];

export function HowItWorksSection() {
  return (
    <SectionContainer id="how-it-works" className="py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Flow</p>
      <h2 className="section-heading mt-3">How it works in 5 steps</h2>
      <ol className="mt-6 grid gap-3 md:grid-cols-5">
        {steps.map((step, i) => (
          <li key={step} className="card-surface rounded-2xl p-4">
            <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-[13px] font-black text-[var(--text)] border border-[var(--surface-border)]">
              {i + 1}
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">Step {i + 1}</p>
            <p className="mt-1 text-sm font-semibold text-[var(--text)]">{step}</p>
          </li>
        ))}
      </ol>
    </SectionContainer>
  );
}
