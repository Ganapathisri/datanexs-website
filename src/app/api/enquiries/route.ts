import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { PACKAGE_MAP } from "@/lib/packages";
import { enquiryHtml, sendEmail } from "@/lib/notify";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const required = ["name", "email", "phone", "country", "requirements", "packageId"];
    for (const key of required) {
      if (!String(body[key] || "").trim()) {
        return NextResponse.json({ error: `Missing required field: ${key}` }, { status: 400 });
      }
    }

    const pkg = PACKAGE_MAP[body.packageId];
    if (!pkg) {
      return NextResponse.json({ error: "Invalid package selected." }, { status: 400 });
    }

    const id = "DNX-" + Date.now().toString().slice(-8);
    const enquiry = {
      id,
      name: String(body.name).slice(0, 120),
      email: String(body.email).slice(0, 180),
      phone: String(body.phone).slice(0, 40),
      company: String(body.company || "").slice(0, 180),
      country: String(body.country).slice(0, 80),
      industry: String(body.industry || "").slice(0, 100),
      package_id: pkg.id,
      package_name: pkg.name,
      budget: String(body.budget || "").slice(0, 80),
      tools: String(body.tools || "").slice(0, 100),
      timeline: String(body.timeline || "").slice(0, 100),
      requirements: String(body.requirements).slice(0, 8000),
      additional: String(body.additional || "").slice(0, 4000),
      status: "new",
      is_read: false,
    };

    const { error } = await supabaseAdmin().from("enquiries").insert(enquiry);
    if (error) throw error;

    const adminEmail = process.env.ADMIN_EMAIL || "Datanexs.digital@gmail.com";
    await Promise.allSettled([
      sendEmail(adminEmail, `New Datanexs Enquiry – ${id} (${pkg.name})`, enquiryHtml(enquiry)),
      sendEmail(
        enquiry.email,
        `We received your Datanexs enquiry – ${id}`,
        `<p>Hi ${enquiry.name},</p>
         <p>Thank you for contacting <b>Datanexs</b>. We received your enquiry for <b>${pkg.name}</b> (Ref: <b>${id}</b>).</p>
         <p>Selvaganapathi will review your requirements and get back to you shortly.</p>
         <p>Regards,<br/>Datanexs · Datanexs.digital@gmail.com · +91 96000 58186</p>`
      ),
    ]);

    return NextResponse.json({ success: true, enquiryId: id });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: e.message || "Unable to submit enquiry." }, { status: 500 });
  }
}
