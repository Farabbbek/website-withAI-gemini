import { createMetadata } from "@/lib/seo";
import { SectionContainer } from "@/components/layout/section-container";
import { ContactLeadForm } from "@/components/sections/contact-lead-form";
import { Card } from "@/components/ui/card";

export const metadata = createMetadata("Contact", "Get in touch to launch your AI assistant.", "/contact");

export default function ContactPage() {
  return (
    <SectionContainer className="py-14">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Contact</p>
        <h1 className="section-heading mt-3">Tell us your growth goals</h1>
        <p className="mt-3 text-muted">Tell us your niche and channels. We will prepare an automation blueprint.</p>
        <Card className="mt-7 rounded-2xl p-6">
          <ContactLeadForm />
        </Card>
      </div>
    </SectionContainer>
  );
}
