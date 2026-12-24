import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = () => new TextEncoder().encode(process.env.ADMIN_SESSION_SECRET || "");

export async function createAdminSession() {
  if (!process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET.length < 32) {
    throw new Error("Set a 32+ character ADMIN_SESSION_SECRET.");
  }
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret());

  (await cookies()).set("datanexs_admin", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 8 * 60 * 60,
  });
}

export async function isAdmin() {
  const token = (await cookies()).get("datanexs_admin")?.value;
  if (!token || !process.env.ADMIN_SESSION_SECRET) return false;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.role === "admin";
  } catch {
    return false;
  }
}

export async function clearAdminSession() {
  (await cookies()).delete("datanexs_admin");
}
