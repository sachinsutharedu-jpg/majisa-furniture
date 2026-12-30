import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { isAdmin } from "@/lib/auth";
import { getDriveConn, uploadToDrive } from "@/lib/drive";
import { slugify } from "@/lib/slug";

export const runtime = "nodejs";

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const MAX_BYTES = 4 * 1024 * 1024;

/** Admin photo upload → Google Drive (or .data/uploads during local development). */
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  const label = String(form?.get("label") ?? "photo");
  if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "No file received." }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ error: "Only JPG, PNG or WEBP photos are allowed." }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Photo is too large (max 4 MB after compression)." }, { status: 413 });

  try {
    if (await getDriveConn()) {
      const id = await uploadToDrive(file, `${slugify(label) || "photo"}-${Date.now()}.${ext}`, file.type);
      return NextResponse.json({ src: `/api/images/${id}` });
    }
    if (process.env.VERCEL) {
      return NextResponse.json({ error: "Connect Google Drive first (Admin → Dashboard)." }, { status: 400 });
    }
    const name = `local-${randomUUID()}.${ext}`;
    const dir = path.join(process.cwd(), ".data", "uploads");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
    return NextResponse.json({ src: `/api/images/${name}`, local: true });
  } catch (e) {
    console.error("[upload]", e);
    return NextResponse.json({ error: e instanceof Error ? e.message : "Upload failed." }, { status: 500 });
  }
}
