import nodemailer from "nodemailer";

export async function sendEmail(to: string, subject: string, html: string) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    console.error("Email notification skipped: GMAIL_USER or GMAIL_APP_PASSWORD is missing.");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      pass,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: `"Datanexs" <${user}>`,
      to,
      replyTo: user,
      subject,
      html,
    });
    console.log("Email sent:", info.messageId, "to", to);
  } catch (error) {
    console.error("Email notification failed:", error);
    throw error;
  }
}

export function enquiryHtml(e: Record<string, any>) {
  return `
    <h2>Datanexs – New Project Enquiry</h2>
    <p><b>Enquiry ID:</b> ${e.id}</p>
    <p><b>Customer:</b> ${e.name}</p>
    <p><b>Email:</b> ${e.email}</p>
    <p><b>WhatsApp / Phone:</b> ${e.phone}</p>
    <p><b>Company:</b> ${e.company || "-"}</p>
    <p><b>Country:</b> ${e.country}</p>
    <p><b>Industry:</b> ${e.industry || "-"}</p>
    <p><b>Package:</b> ${e.package_name}</p>
    <p><b>Budget:</b> ${e.budget || "-"}</p>
    <p><b>Tools:</b> ${e.tools || "-"}</p>
    <p><b>Timeline:</b> ${e.timeline || "-"}</p>
    <p><b>Requirements:</b><br/>${String(e.requirements).replace(/\n/g, "<br/>")}</p>
    <p><b>Additional Notes:</b><br/>${e.additional || "-"}</p>
  `;
}
