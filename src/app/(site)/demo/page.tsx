import { createMetadata } from "@/lib/seo";
import { SectionContainer } from "@/components/layout/section-container";
import { DemoShell } from "@/components/demo/demo-shell";
import { Card } from "@/components/ui/card";

export const metadata = createMetadata(
  "Demo AI Assistant",
  "Try a scenario-based AI business assistant for multiple industries.",
  "/demo",
);

export default function DemoPage() {
  return (
    <SectionContainer className="py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Demo</p>
      <h1 className="section-heading mt-3">Run a live AI workflow scenario</h1>
      <p className="mt-3 text-muted">Switch cases and see how leads are qualified before a human takes over.</p>
      <Card className="mt-7 rounded-2xl p-5">
        <DemoShell />
      </Card>
    </SectionContainer>
  );
}
