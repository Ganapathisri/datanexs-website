import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const company = String(body?.company ?? "").trim();
    const service = String(body?.service ?? body?.package_name ?? "").trim();
    const message = String(body?.message ?? body?.requirements ?? "").trim();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;
    if (!gmailUser || !gmailPass) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser, pass: gmailPass },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeCompany = escapeHtml(company || "Not provided");
    const safeService = escapeHtml(service || "General Enquiry");
    const safeMessage = escapeHtml(message || "No message provided").replace(
      /\r?\n/g,
      "<br/>"
    );

    await transporter.sendMail({
      from: `"Datanexs Website" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email,
      subject: `New Enquiry from ${name} — Datanexs`,
      html: `
        <h2>New Website Enquiry</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Service:</strong> ${safeService}</p>
        <p><strong>Message:</strong><br/>${safeMessage}</p>
      `,
    });

    await transporter.sendMail({
      from: `"Datanexs" <${gmailUser}>`,
      to: email,
      replyTo: gmailUser,
      subject: "Thank you for contacting Datanexs",
      html: `
        <h2>Hi ${safeName},</h2>
        <p>Thank you for reaching out to <strong>Datanexs</strong>. We have received your enquiry and will get back to you shortly.</p>
        <p>Best regards,<br/><strong>Selvaganapathi Sekar</strong><br/>Datanexs — Analytics &amp; BI Consulting</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Enquiry email error:", err);
    return NextResponse.json(
      { error: "Failed to send enquiry email." },
      { status: 500 }
    );
  }
}
