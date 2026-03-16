import { createMetadata } from "@/lib/seo";
import { SectionContainer } from "@/components/layout/section-container";
import { Card } from "@/components/ui/card";

export const metadata = createMetadata("Privacy", "Privacy policy for lead handling.", "/privacy");

export default function PrivacyPage() {
  return (
    <SectionContainer className="py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Legal</p>
      <h1 className="section-heading mt-3">Privacy Policy</h1>
      <Card className="mt-6 rounded-2xl p-6">
        <div className="space-y-3 text-sm text-[var(--text-muted)]">
          <p>We collect contact data you submit through forms to provide consultation and service offers.</p>
          <p>We do not sell personal data to third parties.</p>
          <p>Data may be processed through messaging platforms and email providers to deliver responses.</p>
          <p>You can request removal of your information by contacting us through the contact page.</p>
        </div>
      </Card>
    </SectionContainer>
  );
}
