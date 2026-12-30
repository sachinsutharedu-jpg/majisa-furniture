import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isAdmin } from "@/lib/auth";
import { completeConnection } from "@/lib/drive";

export const runtime = "nodejs";

/** Google sends the owner back here after they click "Allow". */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = url.origin;
  if (!(await isAdmin())) return NextResponse.redirect(`${origin}/admin/login`);

  const jar = await cookies();
  const expected = jar.get("sm_oauth_state")?.value;
  jar.delete("sm_oauth_state");

  const code = url.searchParams.get("code");
  if (url.searchParams.get("error") || !code || !expected || url.searchParams.get("state") !== expected) {
    return NextResponse.redirect(`${origin}/admin?drive=cancelled`);
  }
  try {
    await completeConnection(code, origin);
    return NextResponse.redirect(`${origin}/admin?drive=connected`);
  } catch (e) {
    console.error("[google callback]", e);
    return NextResponse.redirect(`${origin}/admin?drive=error&msg=${encodeURIComponent(e instanceof Error ? e.message : "Unknown error")}`);
  }
}
