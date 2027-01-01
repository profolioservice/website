import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/inquiry-schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 16_000) {
    return NextResponse.json({ error: "This enquiry is too large. Please shorten your message and try again." }, { status: 413, headers: { "Cache-Control": "no-store" } });
  }

  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin) {
    try {
      if (!requestHost || new URL(origin).host.toLowerCase() !== requestHost.toLowerCase()) {
        return NextResponse.json({ error: "This request could not be verified. Refresh the page and try again." }, { status: 403, headers: { "Cache-Control": "no-store" } });
      }
    } catch {
      return NextResponse.json({ error: "This request could not be verified. Refresh the page and try again." }, { status: 403, headers: { "Cache-Control": "no-store" } });
    }
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Please check the form and submit it again." }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  const parsed = inquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  if (parsed.data.company) {
    return NextResponse.json({ error: "This submission could not be accepted." }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !from || !to) {
    return NextResponse.json({ error: "The enquiry email destination is not configured yet; no message was sent. Please try again after the studio connects its verified Resend details." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  const inquiry = parsed.data;
  const safe = {
    name: escapeHtml(inquiry.name),
    email: escapeHtml(inquiry.email),
    service: escapeHtml(inquiry.service),
    budget: escapeHtml(inquiry.budget),
    timeline: escapeHtml(inquiry.timeline),
    description: escapeHtml(inquiry.description).replace(/\n/g, "<br />"),
  };
  const text = [
    "New Profolio project enquiry",
    "",
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Service: ${inquiry.service}`,
    `Budget: ${inquiry.budget}`,
    `Timeline: ${inquiry.timeline}`,
    "",
    "Project description:",
    inquiry.description,
  ].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;color:#17151c;line-height:1.6"><h1 style="font-size:20px">New Profolio project enquiry</h1><p><strong>Name:</strong> ${safe.name}</p><p><strong>Email:</strong> <a href="mailto:${safe.email}">${safe.email}</a></p><p><strong>Service:</strong> ${safe.service}</p><p><strong>Budget:</strong> ${safe.budget}</p><p><strong>Timeline:</strong> ${safe.timeline}</p><h2 style="font-size:16px">Project description</h2><p>${safe.description}</p></div>`;

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: inquiry.email,
        subject: "New project enquiry · Profolio",
        text,
        html,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    });

    if (!providerResponse.ok) {
      console.warn("[inquiry] Resend rejected a project enquiry (HTTP", providerResponse.status, ").");
      return NextResponse.json({ error: "The email provider could not accept this enquiry. No delivery was confirmed. Please try again later." }, { status: 502, headers: { "Cache-Control": "no-store" } });
    }

    return NextResponse.json({ ok: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    console.warn("[inquiry] Resend request failed.");
    return NextResponse.json({ error: timedOut ? "The email provider took too long to respond. No delivery was confirmed; please try again." : "We could not reach the email provider. No delivery was confirmed; please try again later." }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
