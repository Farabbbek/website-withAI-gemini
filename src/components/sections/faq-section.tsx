import { SectionContainer } from "@/components/layout/section-container";
import { faqItems } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

export function FaqSection() {
  return (
    <SectionContainer id="faq" className="py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">FAQ</p>
      <h2 className="section-heading mt-3">Everything you need to know before launch</h2>
      <div className="mt-6 grid gap-3">
        {faqItems.map((item) => (
          <Card key={item.q} className="rounded-xl p-5">
            <div className="flex items-start justify-between gap-4">
              <p className="font-semibold text-[var(--text)]">{item.q}</p>
              <ChevronRight size={16} className="text-[var(--text-muted)]" />
            </div>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{item.a}</p>
          </Card>
        ))}
      </div>
    </SectionContainer>
  );
}
