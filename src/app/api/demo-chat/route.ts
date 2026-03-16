import { NextResponse } from "next/server";
import { chatRequestSchema } from "@/lib/validations";
import { generateDemoReply } from "@/lib/demo-engine";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = chatRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const result = generateDemoReply(parsed.data);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Could not process message" }, { status: 500 });
  }
}
