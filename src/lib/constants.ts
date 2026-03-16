import { ScenarioKey } from "@/types/chat";

export const siteConfig = {
  name: "Aetheris",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  description:
    "AI assistants that automate customer conversations in Telegram, WhatsApp, Instagram and website chat.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/demo", label: "Demo" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export const integrations = ["Telegram", "WhatsApp", "Instagram", "Website Widget"];

export const industries = [
  "Clinics",
  "Beauty Salons",
  "Restaurants",
  "Real Estate",
  "Ecommerce",
  "Service Businesses",
];

export const faqItems = [
  {
    q: "Is this a real AI assistant or fixed bot scripts?",
    a: "Production setup can use LLMs, but this website demo uses scenario logic for speed and reliability.",
  },
  {
    q: "Can leads be sent to my team instantly?",
    a: "Yes. Leads can be pushed to Telegram and email right after qualification.",
  },
  {
    q: "How long does setup take?",
    a: "Most businesses can launch the first automated flow within 3-7 days.",
  },
  {
    q: "Can the assistant work in multiple messengers?",
    a: "Yes. The same logic can be adapted for Telegram, WhatsApp, Instagram and web chat.",
  },
];

export const pricingTiers = [
  {
    name: "Launch",
    setup: "$490 one-time",
    monthly: "$99/month",
    description: "For local businesses that need instant replies and lead capture.",
  },
  {
    name: "Growth",
    setup: "$990 one-time",
    monthly: "$249/month",
    description: "Advanced qualification flows, routing and custom integrations.",
  },
  {
    name: "Enterprise",
    setup: "Custom setup",
    monthly: "Custom",
    description: "Multiple brands, custom SLA, analytics and dedicated support.",
  },
];

export const scenarios: Array<{ key: ScenarioKey; label: string }> = [
  { key: "dental", label: "Dental Clinic" },
  { key: "beauty", label: "Beauty Salon" },
  { key: "restaurant", label: "Restaurant" },
  { key: "real-estate", label: "Real Estate" },
  { key: "ecommerce", label: "Ecommerce" },
];
