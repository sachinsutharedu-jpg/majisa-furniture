import { promises as fs } from "fs";
import path from "path";
import { fetchDriveFile } from "@/lib/drive";

export const runtime = "nodejs";

const CACHE = "public, max-age=31536000, immutable"; // file ids never change → cache forever
const LOCAL = /^local-[a-f0-9-]{36}\.(jpg|png|webp)$/;
const DRIVE = /^[A-Za-z0-9_-]{10,100}$/;
const TYPES: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };

/** Serves uploaded photos: from Google Drive in production, from .data/uploads in local dev. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (LOCAL.test(id)) {
    try {
      const buf = await fs.readFile(path.join(process.cwd(), ".data", "uploads", id));
      return new Response(new Uint8Array(buf), { headers: { "Content-Type": TYPES[id.split(".").pop()!], "Cache-Control": CACHE } });
    } catch {
      return new Response("Not found", { status: 404 });
    }
  }

  if (!DRIVE.test(id)) return new Response("Not found", { status: 404 });
  try {
    const res = await fetchDriveFile(id);
    if (!res.ok || !res.body) return new Response("Not found", { status: 404 });
    const type = res.headers.get("content-type") ?? "image/jpeg";
    if (!type.startsWith("image/")) return new Response("Not found", { status: 404 });
    return new Response(res.body, { headers: { "Content-Type": type, "Cache-Control": CACHE } });
  } catch (e) {
    console.error("[images]", e);
    return new Response("Image unavailable", { status: 502 });
  }
}
