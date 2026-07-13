import { NextResponse } from "next/server";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/enquiry";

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
  const to = process.env.ENQUIRY_TO_EMAIL;
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey || !to) {
    console.log("[enquiry]", data);
    return NextResponse.json({ ok: true, mode: "log" });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: "Karunaada Cafe <onboarding@resend.dev>",
    to: [to],
    subject: `Franchise enquiry — ${data.name} (${data.city})`,
    text: [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `City: ${data.city}`,
      `Plan: ${data.plan}`,
    ].join("\n"),
  });

  if (error) {
    console.error("[enquiry] resend", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
