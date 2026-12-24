import { Resend } from "resend";

export async function sendEmail(to: string, subject: string, html: string) {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return;
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html,
  });
  if (error) console.error("Email notification failed:", error);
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
