import { SectionContainer } from "@/components/layout/section-container";
import { integrations } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function IntegrationsSection() {
  return (
    <SectionContainer className="py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Channels</p>
      <h2 className="section-heading mt-3">Integrations</h2>
      <p className="mt-3 text-muted">Connect your assistant where customers already write.</p>
      <Card className="mt-6 rounded-2xl p-6">
        <p className="text-sm font-semibold text-[var(--text-muted)]">Messaging stack</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {integrations.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      </Card>
      <Card className="mt-4 rounded-2xl p-6 text-sm text-[var(--text-muted)]">
        <span className="text-[var(--text)] font-semibold">Need a custom stack?</span>
        <p className="mt-1">API first architecture makes it possible to connect other sources on enterprise tiers.</p>
      </Card>
    </SectionContainer>
  );
}
