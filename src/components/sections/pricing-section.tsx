import { SectionContainer } from "@/components/layout/section-container";
import { pricingTiers } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <SectionContainer className="py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Pricing</p>
      <h2 className="section-heading mt-3">Simple plans. No hidden fees.</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {pricingTiers.map((tier) => (
          <Card
            key={tier.name}
            className={cn(
              "rounded-2xl p-6",
              tier.name === "Growth" && "border-[var(--surface-border-strong)]",
            )}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {tier.name === "Growth" ? "Most Popular" : "Plan"}
            </p>
            <p className="mt-1 text-2xl font-black">{tier.name}</p>
            <div className="mt-3 flex items-end gap-1">
              <p className="text-3xl font-black">{tier.monthly}</p>
              <p className="pb-1 text-sm text-[var(--text-muted)]">{tier.setup}</p>
            </div>
            <p className="mt-4 text-sm text-[var(--text-muted)]">{tier.description}</p>
            <Button href="/contact" variant={tier.name === "Growth" ? "primary" : "secondary"} className="mt-6 w-full justify-center">
              {tier.name === "Growth" ? "Start Growth Plan" : "Choose This Plan"}
            </Button>
          </Card>
        ))}
      </div>
      <Button href="/pricing" variant="outline" className="mt-6">
        Full pricing details
      </Button>
    </SectionContainer>
  );
}
