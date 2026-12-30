import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { ALLOWED_FILE_TYPES, MAX_FILES, MAX_TOTAL_BYTES, enquirySchema, type Enquiry } from "@/lib/schemas";
import { mongoConfigured } from "@/lib/mongo";
import { saveEnquiry } from "@/lib/store";
import { getDriveConn, uploadToDrive } from "@/lib/drive";
import { sendEnquiryEmail } from "@/lib/email";
import { slugify } from "@/lib/slug";

export const runtime = "nodejs";

const FILE_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : undefined);

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry.
  if (str(form.get("website"))) return NextResponse.json({ ok: true });

  // ---- Validate fields
  const raw: Record<string, unknown> = {};
  for (const key of ["type", "name", "phone", "email", "city", "message", "furnitureType", "dimensions", "material", "budget", "propertyType", "timeline", "possession"]) {
    const v = str(form.get(key));
    if (v !== undefined) raw[key] = v;
  }
  raw.email ??= "";
  raw.rooms = form.getAll("rooms").filter((v): v is string => typeof v === "string");

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors }, { status: 400 });
  }
  const enquiry: Enquiry = parsed.data;

  // ---- Validate files
  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) return NextResponse.json({ error: `Maximum ${MAX_FILES} files.` }, { status: 400 });
  if (files.some((f) => !ALLOWED_FILE_TYPES.includes(f.type))) return NextResponse.json({ error: "Only JPG, PNG, WEBP or PDF files are allowed." }, { status: 400 });
  if (files.reduce((s, f) => s + f.size, 0) > MAX_TOTAL_BYTES) return NextResponse.json({ error: "Attachments are too large (max 4 MB total)." }, { status: 413 });

  // ---- Attachments → owner's Google Drive (or .data/uploads locally when Drive isn't connected)
  const saved_files: { name: string; url: string }[] = [];
  let skipped = 0;
  if (files.length) {
    if (await getDriveConn().catch(() => null)) {
      const stamp = new Date().toISOString().slice(0, 10);
      for (const f of files) {
        try {
          const safe = f.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").slice(-60);
          const id = await uploadToDrive(f, `enquiry-${stamp}-${slugify(enquiry.name)}-${safe}`, f.type);
          saved_files.push({ name: f.name, url: `https://drive.google.com/file/d/${id}/view` });
        } catch (e) {
          console.error("[enquiry] Drive upload failed:", e);
          skipped++;
        }
      }
    } else if (!process.env.VERCEL) {
      const dir = path.join(process.cwd(), ".data", "uploads");
      await fs.mkdir(dir, { recursive: true });
      for (const f of files) {
        try {
          const ext = FILE_EXT[f.type];
          const stored = `enq-${randomUUID()}.${ext}`;
          await fs.writeFile(path.join(dir, stored), Buffer.from(await f.arrayBuffer()));
          saved_files.push({ name: f.name, url: `/api/admin/enquiry-file/${stored}` });
        } catch (e) {
          console.error("[enquiry] Local file save failed:", e);
          skipped++;
        }
      }
    } else {
      skipped = files.length;
    }
  }

  // ---- Save to MongoDB (or .data/store.json locally)
  let saved = false;
  try {
    const { type, name, phone, email, city, message, ...details } = enquiry;
    await saveEnquiry({
      type, name, phone, email: email || null, city, message: message || null, details, files: saved_files,
    });
    saved = true;
  } catch (e) {
    console.error("[enquiry] Save failed:", e);
  }

  // ---- Email notification
  let emailed = false;
  try {
    emailed = await sendEnquiryEmail(enquiry, saved_files, skipped);
  } catch (e) {
    console.error("[enquiry] Email failed:", e);
  }

  if (!mongoConfigured() && !emailed && !saved) {
    console.warn("[enquiry] MongoDB/Resend not configured. Enquiry:", enquiry, `${files.length} file(s)`);
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Enquiries are temporarily unavailable. Please contact us on WhatsApp." }, { status: 503 });
    }
    return NextResponse.json({ ok: true, dev: true });
  }

  if (!saved && !emailed) {
    return NextResponse.json({ error: "We couldn't send your enquiry. Please try again or contact us on WhatsApp." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, local: !mongoConfigured() });
}
