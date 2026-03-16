import { SectionContainer } from "@/components/layout/section-container";
import { Card } from "@/components/ui/card";

const solutions = [
  "AI replies instantly",
  "Captures leads automatically",
  "Qualifies customers with smart questions",
  "Routes hot leads to managers",
];

export function SolutionSection() {
  return (
    <SectionContainer className="py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Core solution</p>
      <h2 className="section-heading mt-3">How automation fixes it in practice</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {solutions.map((item) => (
          <Card key={item} className="rounded-2xl p-6 hover:-translate-y-[2px]">
            <p className="text-lg font-semibold text-[var(--text)]">{item}</p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              The assistant responds, qualifies, captures details and routes leads in one continuous flow.
            </p>
          </Card>
        ))}
      </div>
    </SectionContainer>
  );
}
