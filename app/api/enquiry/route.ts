import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ENQUIRY_FIELDS, enquirySchema, type Enquiry } from "@/lib/enquiry";

async function sendEmail(data: Enquiry) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL?.split(",").map((s) => s.trim()).filter(Boolean);
  if (!apiKey || !to?.length) return "skipped";

  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.ENQUIRY_FROM_EMAIL || "Karunaada Cafe <onboarding@resend.dev>",
    to,
    replyTo: data.email,
    subject: `Franchise enquiry — ${data.name} (${data.city})`,
    text: ENQUIRY_FIELDS.map(([k, label]) => `${label}: ${data[k] || "—"}`).join("\n"),
  });
  if (error) throw new Error(`resend: ${error.message}`);
  return "sent";
}

async function appendToSheet(data: Enquiry) {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return "skipped";

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.GOOGLE_SHEET_WEBHOOK_SECRET ?? "",
      submittedAt: new Date().toISOString(),
      ...data,
    }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.ok) throw new Error(`sheet: ${res.status} ${JSON.stringify(body)}`);
  return "sent";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const data = parsed.data;

  const [email, sheet] = await Promise.allSettled([sendEmail(data), appendToSheet(data)]);
  const results = [email, sheet];
  results.forEach((r) => r.status === "rejected" && console.error("[enquiry]", r.reason));

  const delivered = results.some((r) => r.status === "fulfilled" && r.value === "sent");
  const configured = results.some((r) => !(r.status === "fulfilled" && r.value === "skipped"));

  if (!configured) {
    // Local dev without integrations — keep the lead visible in the server log
    console.log("[enquiry]", data);
    return NextResponse.json({ ok: true, mode: "log" });
  }
  if (!delivered) {
    // Both channels failed: log the payload so the lead isn't lost
    console.error("[enquiry] undelivered", data);
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
