import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    throw new Error("Missing GMAIL_USER or GMAIL_APP_PASSWORD environment variables.");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const company = String(body?.company ?? "").trim();
    const service = String(
      body?.service ?? body?.package_name ?? body?.packageName ?? ""
    ).trim();
    const message = String(body?.message ?? body?.requirements ?? "").trim();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const transporter = getTransporter();
    const fromUser = process.env.GMAIL_USER as string;

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeCompany = escapeHtml(company || "Not provided");
    const safeService = escapeHtml(service || "General Enquiry");
    const safeMessage = escapeHtml(message || "No message provided").replace(
      /\r?\n/g,
      "<br/>"
    );

    // 1. Send enquiry details to Datanexs
    await transporter.sendMail({
      from: `"Datanexs Website" <${fromUser}>`,
      to: fromUser,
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

    // 2. Send automatic Thank-You email to the customer
    await transporter.sendMail({
      from: `"Datanexs" <${fromUser}>`,
      to: email,
      replyTo: fromUser,
      subject: "Thank you for contacting Datanexs",
      html: `
        <h2>Hi ${safeName},</h2>
        <p>Thank you for reaching out to Datanexs. We have received your enquiry and will get back to you shortly.</p>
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
