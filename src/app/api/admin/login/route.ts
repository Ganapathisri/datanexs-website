import { NextResponse } from "next/server";
import { createAdminSession } from "@/lib/admin";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const expectedEmail = (process.env.ADMIN_EMAIL_LOGIN || process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const expectedPassword = (process.env.ADMIN_PASSWORD || "").trim();

  if (!expectedEmail || !expectedPassword) {
    return NextResponse.json(
      {
        error: `Missing env on Vercel — hasEmail: ${Boolean(expectedEmail)}, hasPassword: ${Boolean(expectedPassword)}`,
      },
      { status: 500 }
    );
  }

  if (String(email || "").trim().toLowerCase() !== expectedEmail) {
    return NextResponse.json({ error: "Email does not match ADMIN_EMAIL_LOGIN" }, { status: 401 });
  }

  if (String(password || "").trim() !== expectedPassword) {
    return NextResponse.json({ error: "Password does not match ADMIN_PASSWORD" }, { status: 401 });
  }

  try {
    await createAdminSession();
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
