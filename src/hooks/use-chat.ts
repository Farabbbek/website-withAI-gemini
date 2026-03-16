"use client";

import { useState } from "react";
import { ChatMessage, LeadState, ScenarioKey } from "@/types/chat";

function createMessage(role: "assistant" | "user", text: string): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    text,
    createdAt: new Date().toISOString(),
  };
}

export function useChat(scenario: ScenarioKey) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage("assistant", "Hi! I am your AI business assistant. Ask anything to start."),
  ]);
  const [loading, setLoading] = useState(false);
  const [quickReplies, setQuickReplies] = useState<string[]>([]);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadState, setLeadState] = useState<LeadState>({});

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMessage = createMessage("user", text.trim());
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/demo-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario,
          message: text,
          history: nextMessages,
          leadState,
        }),
      });

      const data = await res.json();
      const assistantMessage = createMessage("assistant", data.reply || "I can help with that.");
      setMessages((prev) => [...prev, assistantMessage]);
      setQuickReplies(data.quickReplies || []);
      setShowLeadForm(Boolean(data.showLeadForm));
      setLeadState(data.leadState || {});
    } finally {
      setLoading(false);
    }
  };

  return {
    messages,
    loading,
    quickReplies,
    showLeadForm,
    leadState,
    setLeadState,
    sendMessage,
  };
}
