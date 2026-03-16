"use client";

import { useState } from "react";

interface LeadFormInput {
  name: string;
  phone: string;
  company?: string;
  message: string;
  source?: string;
}

export function useLeadForm(defaultSource = "website") {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string>("");
  const [error, setError] = useState<string>("");

  const submitLead = async (payload: LeadFormInput) => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, source: payload.source || defaultSource }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Could not submit lead");
      }
      setSuccess("Thanks! Our team will contact you shortly.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return { loading, success, error, submitLead };
}
