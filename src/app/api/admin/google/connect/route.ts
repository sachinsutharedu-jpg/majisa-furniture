import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { isAdmin } from "@/lib/auth";
import { authUrl, googleConfigured } from "@/lib/drive";

export const runtime = "nodejs";

/** Starts "Connect Google Drive": sends the owner to Google's consent screen. */
export async function GET(req: Request) {
  const origin = new URL(req.url).origin;
  if (!(await isAdmin())) return NextResponse.redirect(`${origin}/admin/login`);
  if (!googleConfigured()) return NextResponse.redirect(`${origin}/admin?drive=not-configured`);

  const state = randomUUID();
  const res = NextResponse.redirect(authUrl(origin, state));
  res.cookies.set("sm_oauth_state", state, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 600, path: "/" });
  return res;
}
