import { SectionContainer } from "@/components/layout/section-container";
import { industries } from "@/lib/constants";

export function IndustriesSection() {
  return (
    <SectionContainer id="industries" className="py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Use cases</p>
      <h2 className="section-heading mt-3">Industries we automate</h2>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {industries.map((item) => (
          <div
            key={item}
            className="card-surface rounded-xl px-4 py-3 text-sm font-semibold text-[var(--text)] transition hover:-translate-y-[2px]"
          >
            {item}
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
