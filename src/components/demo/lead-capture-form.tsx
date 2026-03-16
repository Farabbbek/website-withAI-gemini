"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLeadForm } from "@/hooks/use-lead-form";

export function LeadCaptureForm() {
  const { loading, success, error, submitLead } = useLeadForm("demo-chat");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <form
      className="mt-4 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-3"
      onSubmit={(e) => {
        e.preventDefault();
        void submitLead({
          name,
          phone,
          message: "Lead captured from demo chat",
          source: "demo",
        });
      }}
    >
      <p className="mb-2 text-xs text-[var(--text-muted)]">Leave contact to continue with a manager</p>
      <div className="grid gap-2 md:grid-cols-2">
        <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input placeholder="Phone / WhatsApp" value={phone} onChange={(e) => setPhone(e.target.value)} required />
      </div>
      <Button className="mt-3" disabled={loading}>
        {loading ? "Sending..." : "Send Contact"}
      </Button>
      {success && <p className="mt-2 text-xs text-emerald-300">{success}</p>}
      {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}
    </form>
  );
}
