import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";

export const runtime = "nodejs";

const FILE_RE = /^enq-[a-f0-9-]{36}\.(jpg|png|webp|pdf)$/;
const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  pdf: "application/pdf",
};

/** Admin-only access to locally stored quote attachments (when Google Drive is not connected in dev). */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const { id } = await params;
  if (!FILE_RE.test(id)) return new Response("Not found", { status: 404 });

  try {
    const buf = await fs.readFile(path.join(process.cwd(), ".data", "uploads", id));
    const ext = id.split(".").pop()!;
    return new Response(new Uint8Array(buf), {
      headers: {
        "Content-Type": TYPES[ext],
        "Cache-Control": "private, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
