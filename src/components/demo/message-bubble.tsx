import { ChatMessage } from "@/types/chat";
import { cn } from "@/lib/utils";

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div
      className={cn(
        "max-w-[86%] rounded-2xl px-3 py-2 text-sm leading-relaxed transition",
        isUser ? "ml-auto border border-[var(--accent)]/50 bg-[var(--accent)]/22 text-[#071018]" : "border border-white/10 bg-white/8 text-[var(--text)]",
      )}
    >
      {message.text}
    </div>
  );
}
