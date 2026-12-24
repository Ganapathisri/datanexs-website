import { NextResponse } from "next/server";
import { createAdminSession } from "@/lib/admin";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const expectedEmail = (process.env.ADMIN_EMAIL_LOGIN || process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const expectedPassword = (process.env.ADMIN_PASSWORD || "").trim();
  const submittedEmail = String(email || "").trim().toLowerCase();
  const submittedPassword = String(password || "").trim();

  if (!expectedEmail || !expectedPassword || submittedEmail !== expectedEmail || submittedPassword !== expectedPassword) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  try {
    await createAdminSession();
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
