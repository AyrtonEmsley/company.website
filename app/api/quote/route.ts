import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();
  if (!data.name || !data.email || !data.phone || !data.address || !data.service) return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.COMPANY_EMAIL;
  if (!apiKey || !to) return NextResponse.json({ error: "Quote email is not configured yet. Please call us instead." }, { status: 503 });
  const email = { from: process.env.FROM_EMAIL || "LE Electrical <onboarding@resend.dev>", to: [to], subject: `New quote request — ${data.service}`, reply_to: data.email, text: `New quote request\n\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nAddress: ${data.address}\nService: ${data.service}\nMessage: ${data.message || "No additional details"}` };
  const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify(email) });
  if (!response.ok) return NextResponse.json({ error: "We could not send your enquiry. Please call us instead." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
