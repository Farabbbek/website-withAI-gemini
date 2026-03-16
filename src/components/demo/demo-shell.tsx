"use client";

import { useState } from "react";
import { ScenarioKey } from "@/types/chat";
import { ScenarioSelector } from "@/components/demo/scenario-selector";
import { ChatWindow } from "@/components/demo/chat-window";

export function DemoShell() {
  const [scenario, setScenario] = useState<ScenarioKey>("dental");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <aside className="card-surface rounded-2xl p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[color:rgba(165,176,194,0.75)]">AI Sandbox</p>
        <h1 className="mt-3 text-3xl font-black">AI Demo Assistant</h1>
        <p className="mt-3 text-sm text-muted">
          This demo simulates scenario-specific assistants that answer questions, qualify leads and request contact details.
        </p>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">Select scenario</p>
        <div className="mt-2">
          <ScenarioSelector value={scenario} onChange={setScenario} />
        </div>
        <div className="mt-5 text-xs text-[var(--text-muted)]">
          Switch between clinics, restaurants, ecommerce and retail scenarios to test qualification and handoff logic.
        </div>
      </aside>
      <ChatWindow scenario={scenario} />
    </div>
  );
}
