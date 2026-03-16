export type ScenarioKey =
  | "dental"
  | "beauty"
  | "restaurant"
  | "real-estate"
  | "ecommerce";

export type ChatRole = "assistant" | "user";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  createdAt: string;
}

export interface LeadState {
  name?: string;
  phone?: string;
  intent?: string;
  budget?: string;
}

export interface DemoChatRequest {
  scenario: ScenarioKey;
  message: string;
  history: ChatMessage[];
  leadState?: LeadState;
}

export interface DemoChatResponse {
  reply: string;
  quickReplies: string[];
  showLeadForm: boolean;
  leadFieldsNeeded: Array<keyof LeadState>;
  leadState: LeadState;
}
