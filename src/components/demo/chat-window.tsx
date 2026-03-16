"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useChat } from "@/hooks/use-chat";
import { ScenarioKey } from "@/types/chat";
import { MessageBubble } from "@/components/demo/message-bubble";
import { QuickActions } from "@/components/demo/quick-actions";
import { LeadCaptureForm } from "@/components/demo/lead-capture-form";

export function ChatWindow({ scenario }: { scenario: ScenarioKey }) {
  const { messages, loading, sendMessage, quickReplies, showLeadForm } = useChat(scenario);
  const [value, setValue] = useState("");

  return (
    <div className="card-surface rounded-2xl p-4">
      <div className="mb-3 border-b border-[var(--surface-border)] pb-3 text-sm font-medium text-[var(--text-muted)]">
        Conversation preview • {scenario}
      </div>
      <div className="h-[420px] space-y-2 overflow-y-auto pr-1">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
      </div>

      <QuickActions items={quickReplies} onPick={(text) => void sendMessage(text)} />
      {showLeadForm && <LeadCaptureForm />}

      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage(value);
          setValue("");
        }}
      >
        <Input
          placeholder="Ask anything about this scenario..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={loading}
        />
        <Button disabled={loading} className="shrink-0">
          {loading ? "..." : "Send"}
        </Button>
      </form>
    </div>
  );
}
