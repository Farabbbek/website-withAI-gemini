import { SectionContainer } from "@/components/layout/section-container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function DemoPreviewSection() {
  return (
    <SectionContainer className="py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Demo</p>
      <h2 className="section-heading mt-3">Test it before deploy</h2>
      <p className="mt-3 text-muted">Run scenarios and feel how the assistant handles lead qualification flow.</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <Card className="rounded-2xl p-6">
          <h3 className="text-2xl font-semibold">Try a scenario-based AI assistant</h3>
          <p className="mt-3 text-muted">
            Switch between dental, beauty, restaurant, real estate and ecommerce demos.
          </p>
          <Button href="/demo" className="mt-6">
            Open Demo Chat
          </Button>
          <Button href="/contact" variant="outline" className="mt-3 ml-3 md:mt-6">
            Book implementation call
          </Button>
        </Card>
        <Card className="rounded-2xl p-6">
          <p className="text-sm text-[var(--text-muted)]">Conversation sample</p>
          <div className="mt-4 space-y-2 text-sm">
            <p className="rounded-xl bg-white/10 px-3 py-2">Can I book tomorrow evening?</p>
            <p className="rounded-xl bg-[var(--accent)]/25 px-3 py-2 text-[#071018]">
              Yes. Please share your name and phone to secure the slot.
            </p>
          </div>
        </Card>
      </div>
    </SectionContainer>
  );
}
