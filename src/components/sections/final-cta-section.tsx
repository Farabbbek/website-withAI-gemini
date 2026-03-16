import { SectionContainer } from "@/components/layout/section-container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function FinalCtaSection() {
  return (
    <SectionContainer className="py-14">
      <Card className="rounded-3xl border-[var(--surface-border-strong)] bg-[var(--surface-card-strong)] p-10 text-center">
        <h2 className="section-heading">Turn chats into qualified leads, automatically</h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted">
          Launch your AI assistant in days and stop losing revenue from unanswered messages.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button href="/demo">Try Demo</Button>
          <Button href="/contact" variant="secondary">
            Request Consultation
          </Button>
        </div>
      </Card>
    </SectionContainer>
  );
}
