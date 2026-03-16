import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { deliverLead } from "@/lib/lead-delivery";

const rateLimitMap = new Map<string, number>();

function getClientIp(req: Request) {
  const xForwardedFor = req.headers.get("x-forwarded-for");
  if (xForwardedFor) return xForwardedFor.split(",")[0].trim();
  return "unknown";
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const now = Date.now();
    const last = rateLimitMap.get(ip);
    if (last && now - last < 12_000) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }
    rateLimitMap.set(ip, now);

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    if (parsed.data.website) {
      return NextResponse.json({ success: true, leadId: `spam-${Date.now()}` });
    }

    const lead = {
      name: parsed.data.name,
      phone: parsed.data.phone,
      company: parsed.data.company || "",
      message: parsed.data.message,
      source: parsed.data.source || "website",
    };

    await deliverLead(lead);

    return NextResponse.json({ success: true, leadId: `lead-${Date.now()}` });
  } catch {
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
