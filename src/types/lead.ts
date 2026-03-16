export interface LeadPayload {
  name: string;
  phone: string;
  company?: string;
  message: string;
  source?: string;
}

export interface LeadResult {
  success: boolean;
  leadId: string;
}
