import { SectionContainer } from "@/components/layout/section-container";

const workflowCards = [
  {
    number: "01",
    title: "Capture every inbound conversation",
    description:
      "Pull inquiries from Telegram, WhatsApp, Instagram, and web chat into one AI-led flow without losing context.",
  },
  {
    number: "02",
    title: "Qualify leads automatically",
    description:
      "Ask the right follow-up questions, collect contact details, and surface intent before your team even steps in.",
  },
  {
    number: "03",
    title: "Route hot leads with full context",
    description:
      "Send ready-to-convert conversations to managers with summary, contact data, and next-step recommendations.",
  },
];

export function ProblemSection() {
  return (
    <SectionContainer className="py-24">
      <section className="relative overflow-hidden border border-[var(--surface-border)] bg-[rgba(7,11,18,0.72)]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,rgba(103,222,201,0.08),transparent_62%)]" />

        <div className="grid border-b border-[var(--surface-border)] md:grid-cols-[1.2fr_0.9fr]">
          <div className="border-b border-[var(--surface-border)] p-8 md:border-b-0 md:border-r md:p-12 lg:p-14">
            <div className="inline-flex rounded-sm border border-[var(--surface-border)] bg-white/[0.03] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]">
              Automation System
            </div>
            <h2 className="mt-8 max-w-[8ch] text-5xl font-light leading-[0.94] tracking-[-0.05em] text-[var(--text)] md:text-6xl lg:text-[82px]">
              From inquiry to qualified lead
            </h2>
          </div>

          <div className="flex items-center p-8 md:p-12 lg:p-14">
            <p className="max-w-xl text-lg leading-[1.8] text-[color:rgba(165,176,194,0.88)]">
              Build an AI workflow that elevates the full customer conversation lifecycle, from instant first response
              to polished lead qualification and clean manager handoff.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3">
          {workflowCards.map((card, index) => (
            <article
              key={card.number}
              className={[
                "group flex min-h-[320px] flex-col justify-between border-[var(--surface-border)] p-8 transition-colors duration-300 md:min-h-[420px] md:p-10",
                index < workflowCards.length - 1 ? "border-b md:border-b-0 md:border-r" : "",
              ].join(" ")}
            >
              <span className="text-4xl font-light tracking-[-0.06em] text-[var(--text)]/88">{card.number}</span>

              <div className="max-w-[18rem]">
                <h3 className="text-3xl font-light leading-[1.05] tracking-[-0.04em] text-[var(--text)] md:text-[44px]">
                  {card.title}
                </h3>
                <p className="mt-6 text-base leading-8 text-[color:rgba(165,176,194,0.82)]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SectionContainer>
  );
}
