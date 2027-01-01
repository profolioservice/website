import { NextResponse } from "next/server";
import { internshipSchema, MAX_RESUME_BYTES } from "@/lib/internship-schema";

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

function sanitizeFilename(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 3_500_000) {
    return NextResponse.json(
      { error: "Your resume file is too large. Please upload a file under 2 MB." },
      { status: 413, headers: { "Cache-Control": "no-store" } },
    );
  }

  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin) {
    try {
      if (!requestHost || new URL(origin).host.toLowerCase() !== requestHost.toLowerCase()) {
        return NextResponse.json(
          { error: "This request could not be verified. Refresh the page and try again." },
          { status: 403, headers: { "Cache-Control": "no-store" } },
        );
      }
    } catch {
      return NextResponse.json(
        { error: "This request could not be verified. Refresh the page and try again." },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      );
    }
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please check the form and submit it again." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const parsed = internshipSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please check all required fields and try again." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (parsed.data.company) {
    return NextResponse.json(
      { error: "This submission could not be accepted." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const decodedBytes = Buffer.from(parsed.data.resumeContentBase64, "base64").byteLength;
  if (!decodedBytes || decodedBytes > MAX_RESUME_BYTES) {
    return NextResponse.json(
      { error: "Resume file must be valid and 2 MB or smaller." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !from || !to) {
    return NextResponse.json(
      {
        error:
          "The internship application inbox is not configured yet; no application was sent. Please try again after the studio connects its verified Resend details, or email profolio.service@gmail.com directly.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const application = parsed.data;
  const portfolioDisplay = application.portfolioUrl || "Not provided";
  const safe = {
    name: escapeHtml(application.name),
    phone: escapeHtml(application.phone),
    email: escapeHtml(application.email),
    portfolioUrl: escapeHtml(portfolioDisplay),
    resumeFileName: escapeHtml(application.resumeFileName),
  };

  const text = [
    "New Profolio internship application",
    "",
    `Name: ${application.name}`,
    `Contact Number: ${application.phone}`,
    `Email: ${application.email}`,
    `Portfolio Link: ${portfolioDisplay}`,
    `Resume Attached: ${application.resumeFileName}`,
    "",
    "Program terms acknowledged: Free internship (MSME startup); optional certificate after completion for ₹499.",
  ].join("\n");

  const html = `<div style="font-family:Arial,sans-serif;color:#17151c;line-height:1.6"><h1 style="font-size:20px">New Profolio internship application</h1><p><strong>Name:</strong> ${safe.name}</p><p><strong>Contact Number:</strong> ${safe.phone}</p><p><strong>Email:</strong> <a href="mailto:${safe.email}">${safe.email}</a></p><p><strong>Portfolio Link:</strong> ${application.portfolioUrl ? `<a href="${safe.portfolioUrl}">${safe.portfolioUrl}</a>` : "Not provided"}</p><p><strong>Resume Attached:</strong> ${safe.resumeFileName}</p><p style="font-size:13px;color:#555">Acknowledged: Free internship (MSME startup); optional completion certificate ₹499.</p></div>`;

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
        reply_to: application.email,
        subject: `New internship application · ${application.name}`,
        text,
        html,
        attachments: [
          {
            filename: sanitizeFilename(application.resumeFileName),
            content: application.resumeContentBase64,
          },
        ],
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });

    if (!providerResponse.ok) {
      console.warn("[internship] Resend rejected an internship application (HTTP", providerResponse.status, ").");
      return NextResponse.json(
        { error: "The email provider could not accept this application. No delivery was confirmed. Please try again later." },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json({ ok: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    console.warn("[internship] Resend request failed.");
    return NextResponse.json(
      {
        error: timedOut
          ? "The email provider took too long to respond. No delivery was confirmed; please try again."
          : "We could not reach the email provider. No delivery was confirmed; please try again later.",
      },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
