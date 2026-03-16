import { DemoChatRequest, DemoChatResponse, ScenarioKey } from "@/types/chat";

const scenarioContext: Record<ScenarioKey, { opening: string; offer: string }> = {
  dental: {
    opening: "Hi! I can help with teeth cleaning, implants, braces and appointment slots.",
    offer: "Would you like a free 10-minute consultation call with our dental coordinator?",
  },
  beauty: {
    opening: "Hello! I can assist with facial care, laser, hair and manicure bookings.",
    offer: "Would you like me to reserve a consultation slot this week?",
  },
  restaurant: {
    opening: "Hi! I can help with table reservations, menu questions and event bookings.",
    offer: "Would you like me to reserve a table now?",
  },
  "real-estate": {
    opening: "Hello! I can help you find listings by budget, district and property type.",
    offer: "Would you like to speak with an agent and receive curated options today?",
  },
  ecommerce: {
    opening: "Hi! I can help with product questions, shipping, payment and order tracking.",
    offer: "Would you like a personalized product recommendation and a manager callback?",
  },
};

function findIntent(message: string): string {
  const m = message.toLowerCase();
  if (/(price|cost|fee|how much)/.test(m)) return "pricing";
  if (/(book|appointment|reserve|schedule)/.test(m)) return "booking";
  if (/(address|location|where)/.test(m)) return "location";
  if (/(delivery|shipping|time|hours)/.test(m)) return "timing";
  return "general";
}

function getQuickReplies(intent: string) {
  if (intent === "pricing") return ["What is included?", "Any discounts?", "Can I book now?"];
  if (intent === "booking") return ["Tomorrow morning", "This weekend", "Need consultation first"];
  return ["Tell me price", "How fast can I start?", "Connect me to manager"];
}

export function generateDemoReply(payload: DemoChatRequest): DemoChatResponse {
  const context = scenarioContext[payload.scenario];
  const intent = findIntent(payload.message);
  const currentLead = payload.leadState || {};
  const historySize = payload.history.length;

  let reply = context.opening;
  let showLeadForm = false;
  let leadFieldsNeeded: Array<keyof DemoChatResponse["leadState"]> = [];

  if (historySize <= 1) {
    reply = `${context.opening} What are you looking for today?`;
  } else if (intent === "pricing") {
    reply = "Pricing depends on your request type and urgency. I can estimate in 1 minute if you share your goal.";
  } else if (intent === "booking") {
    reply = "Great. I can pre-book a slot and pass your details to a manager for confirmation.";
  } else if (intent === "location") {
    reply = "We serve central and nearby districts. Share your area and I will suggest best available option.";
  } else {
    reply = `${context.offer} I can also collect your contact to continue in WhatsApp or Telegram.`;
  }

  if (!currentLead.name || !currentLead.phone || historySize > 3) {
    showLeadForm = true;
    leadFieldsNeeded = ["name", "phone"];
  }

  return {
    reply,
    quickReplies: getQuickReplies(intent),
    showLeadForm,
    leadFieldsNeeded,
    leadState: {
      ...currentLead,
      intent,
    },
  };
}
