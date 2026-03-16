import { createMetadata } from "@/lib/seo";
import { SectionContainer } from "@/components/layout/section-container";
import { pricingTiers } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = createMetadata("Pricing", "Setup fees and monthly plans.", "/pricing");

export default function PricingPage() {
  return (
    <SectionContainer className="py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Pricing</p>
      <h1 className="section-heading mt-3">Clear pricing for each growth stage</h1>
      <p className="mt-3 text-muted">Clear setup pricing and support plans for different business sizes.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {pricingTiers.map((tier) => (
          <Card key={tier.name} className={cn("rounded-2xl p-6", tier.name === "Growth" && "border-[var(--surface-border-strong)]")}>
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">{tier.name === "Growth" ? "Most Popular" : "Plan"}</p>
            <p className="mt-1 text-2xl font-black">{tier.name}</p>
            <div className="mt-3 flex items-center gap-2">
              <p className="text-2xl font-semibold">{tier.monthly}</p>
              <p className="text-sm text-[var(--text-muted)]">({tier.setup})</p>
            </div>
            <p className="mt-3 text-sm text-[var(--text-muted)]">{tier.description}</p>
            <Button href="/contact" className="mt-5 w-full" variant={tier.name === "Growth" ? "primary" : "secondary"}>
              Choose {tier.name}
            </Button>
          </Card>
        ))}
      </div>
      <Button href="/contact" className="mt-7">
        Request Proposal
      </Button>
    </SectionContainer>
  );
}
