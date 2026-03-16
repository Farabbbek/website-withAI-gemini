"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useLeadForm } from "@/hooks/use-lead-form";

export function ContactLeadForm() {
  const { loading, success, error, submitLead } = useLeadForm("contact-page");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  return (
    <form
      className="mt-6"
      onSubmit={(e) => {
        e.preventDefault();
        void submitLead({ name, phone, company, message });
      }}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input placeholder="Phone / Messenger" value={phone} onChange={(e) => setPhone(e.target.value)} required />
      </div>
      <Input
        className="mt-3"
        placeholder="Company (optional)"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
      <Textarea
        className="mt-3 min-h-28"
        placeholder="Describe your business and goals"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <Button className="mt-4" disabled={loading}>
        {loading ? "Sending..." : "Send Request"}
      </Button>
      {success && <p className="mt-2 text-sm text-emerald-300">{success}</p>}
      {error && <p className="mt-2 text-sm text-rose-300">{error}</p>}
    </form>
  );
}
