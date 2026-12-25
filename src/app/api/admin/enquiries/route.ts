import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// 1. Send enquiry details to YOU
await transporter.sendMail({
  from: `"Datanexs Website" <${process.env.GMAIL_USER}>`,
  to: process.env.GMAIL_USER,
  replyTo: email,
  subject: `New Enquiry from ${name} — Datanexs`,
  html: `
    <h2>New Website Enquiry</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
    <p><strong>Company:</strong> ${company || "Not provided"}</p>
    <p><strong>Service:</strong> ${service || "General Enquiry"}</p>
    <p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
  `,
});

// 2. Send automatic Thank-You email to the CUSTOMER
await transporter.sendMail({
  from: `"Datanexs" <${process.env.GMAIL_USER}>`,
  to: email,
  replyTo: process.env.GMAIL_USER,
  subject: "Thank you for contacting Datanexs",
  html: `
    <h2>Hi ${name},</h2>
    <p>Thank you for reaching out to <strong>Datanexs</strong>. We have received your enquiry and will get back to you shortly.</p>
    <p>Best regards,<br/><strong>Selvaganapathi Sekar</strong><br/>Datanexs — Analytics & BI Consulting</p>
  `,
});
