import nodemailer from "nodemailer";
import { LeadPayload } from "@/types/lead";

function formatLeadText(lead: LeadPayload) {
  return [
    "New lead from website",
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Company: ${lead.company || "-"}`,
    `Source: ${lead.source || "website"}`,
    `Message: ${lead.message}`,
  ].join("\n");
}

async function sendToTelegram(lead: LeadPayload) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return { sent: false, reason: "telegram_not_configured" };
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: formatLeadText(lead),
    }),
  });

  return { sent: res.ok, reason: res.ok ? "ok" : "telegram_failed" };
}

async function sendToEmail(lead: LeadPayload) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.LEAD_EMAIL_TO;

  if (!host || !user || !pass || !to) {
    return { sent: false, reason: "email_not_configured" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `Aetheris <${user}>`,
    to,
    subject: "New website lead",
    text: formatLeadText(lead),
  });

  return { sent: true, reason: "ok" };
}

export async function deliverLead(lead: LeadPayload) {
  const telegram = await sendToTelegram(lead);
  if (telegram.sent) return telegram;

  const email = await sendToEmail(lead);
  return email;
}
