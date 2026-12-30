import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { ObjectId, type Filter } from "mongodb";
import { collections, mongoConfigured, type EnquiryDoc } from "./mongo";

/**
 * Tiny content store.
 * - Production: MongoDB collections `content` + `settings` (see lib/mongo.ts)
 * - Local dev without MONGODB_URI: a JSON file in .data/ so the admin works out of the box
 */
export type Kind = "category" | "product" | "project";
export type Row<T> = T & { id: string; sort: number };
export type EnquiryStatus = "new" | "contacted" | "quoted" | "won" | "lost";
export type EnquiryRecord = {
  id: string;
  type: "piece" | "full_home";
  name: string;
  phone: string;
  email: string | null;
  city: string;
  message: string | null;
  details: Record<string, unknown>;
  files: { name: string; url: string }[];
  status: EnquiryStatus;
  createdAt: string;
};

type LocalDb = {
  content: { id: string; kind: Kind; sort: number; data: unknown }[];
  settings: Record<string, unknown>;
  enquiries?: EnquiryRecord[];
};

const LOCAL_FILE = path.join(process.cwd(), ".data", "store.json");

export const storeMode = (): "mongodb" | "local" => (mongoConfigured() ? "mongodb" : "local");

function assertWritableLocal() {
  if (process.env.VERCEL) {
    throw new Error("Database not configured. Add MONGODB_URI in Vercel → Settings → Environment Variables.");
  }
}

async function readLocal(): Promise<LocalDb> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8")) as LocalDb;
  } catch {
    return { content: [], settings: {} };
  }
}

async function writeLocal(db: LocalDb) {
  assertWritableLocal();
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(db, null, 2));
}

const strip = <T extends object>(o: T) => {
  const { id: _id, sort: _sort, ...rest } = o as T & { id?: string; sort?: number };
  return rest as Record<string, unknown>;
};

export async function listContent<T>(kind: Kind): Promise<Row<T>[]> {
  const c = await collections();
  if (c) {
    const docs = await c.content.find({ kind }).sort({ sort: 1 }).toArray();
    return docs.map((d) => ({ ...(d.data as T), id: d._id, sort: d.sort }));
  }
  const db = await readLocal();
  return db.content
    .filter((r) => r.kind === kind)
    .sort((a, b) => a.sort - b.sort)
    .map((r) => ({ ...(r.data as T), id: r.id, sort: r.sort }));
}

export async function getContent<T>(kind: Kind, id: string): Promise<Row<T> | null> {
  return (await listContent<T>(kind)).find((r) => r.id === id) ?? null;
}

/** Insert or update. New rows go to the end unless `sort` is given. */
export async function saveContent<T extends object>(kind: Kind, id: string, data: T, sort?: number) {
  const existing = await listContent<T>(kind);
  const current = existing.find((r) => r.id === id);
  const finalSort = sort ?? current?.sort ?? (existing.length ? Math.max(...existing.map((r) => r.sort)) + 1 : 0);
  const payload = strip(data);

  const c = await collections();
  if (c) {
    await c.content.replaceOne({ _id: id }, { kind, sort: finalSort, data: payload, updatedAt: new Date() }, { upsert: true });
    return;
  }
  const db = await readLocal();
  const i = db.content.findIndex((r) => r.id === id);
  const row = { id, kind, sort: finalSort, data: payload };
  if (i >= 0) db.content[i] = row;
  else db.content.push(row);
  await writeLocal(db);
}

export async function deleteContent(id: string) {
  const c = await collections();
  if (c) {
    await c.content.deleteOne({ _id: id });
    return;
  }
  const db = await readLocal();
  db.content = db.content.filter((r) => r.id !== id);
  await writeLocal(db);
}

/** Re-order a subset of rows: they keep the same sort "slots" but in the new order. */
export async function reorderContent(kind: Kind, orderedIds: string[]) {
  const rows = await listContent<object>(kind);
  const slots = rows.filter((r) => orderedIds.includes(r.id)).map((r) => r.sort).sort((a, b) => a - b);
  const c = await collections();
  if (c) {
    await c.content.bulkWrite(orderedIds.map((id, i) => ({ updateOne: { filter: { _id: id }, update: { $set: { sort: slots[i], updatedAt: new Date() } } } })));
    return;
  }
  const db = await readLocal();
  orderedIds.forEach((id, i) => {
    const r = db.content.find((x) => x.id === id);
    if (r) r.sort = slots[i];
  });
  await writeLocal(db);
}

export async function getSetting<T>(key: string): Promise<T | null> {
  const c = await collections();
  if (c) return ((await c.settings.findOne({ _id: key }))?.value as T) ?? null;
  return ((await readLocal()).settings[key] as T) ?? null;
}

export async function setSetting(key: string, value: unknown | null) {
  const c = await collections();
  if (c) {
    if (value === null) await c.settings.deleteOne({ _id: key });
    else await c.settings.replaceOne({ _id: key }, { value, updatedAt: new Date() }, { upsert: true });
    return;
  }
  const db = await readLocal();
  if (value === null) delete db.settings[key];
  else db.settings[key] = value;
  await writeLocal(db);
}

/* ---------- Enquiries (MongoDB or local .data/store.json) ---------- */
function mongoIdFilter(id: string): Filter<EnquiryDoc> {
  return (ObjectId.isValid(id) && String(new ObjectId(id)) === id ? { _id: new ObjectId(id) } : { _id: id }) as Filter<EnquiryDoc>;
}

export async function saveEnquiry(input: Omit<EnquiryRecord, "id" | "status" | "createdAt">): Promise<string> {
  const now = new Date();
  const c = await collections();
  if (c) {
    const res = await c.enquiries.insertOne({ ...input, status: "new", createdAt: now });
    return String(res.insertedId);
  }
  const db = await readLocal();
  const id = randomUUID();
  db.enquiries ??= [];
  db.enquiries.unshift({ ...input, id, status: "new", createdAt: now.toISOString() });
  await writeLocal(db);
  return id;
}

export async function listEnquiries(): Promise<EnquiryRecord[]> {
  const c = await collections();
  if (c) {
    const docs = await c.enquiries.find().sort({ createdAt: -1 }).toArray();
    return docs.map((d) => ({
      id: String(d._id),
      type: d.type,
      name: d.name,
      phone: d.phone,
      email: d.email,
      city: d.city,
      message: d.message,
      details: d.details ?? {},
      files: d.files ?? [],
      status: d.status ?? "new",
      createdAt: d.createdAt instanceof Date ? d.createdAt.toISOString() : String(d.createdAt),
    }));
  }
  const db = await readLocal();
  return [...(db.enquiries ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
  const c = await collections();
  if (c) {
    await c.enquiries.updateOne(mongoIdFilter(id), { $set: { status } });
    return;
  }
  const db = await readLocal();
  const row = db.enquiries?.find((e) => e.id === id);
  if (row) {
    row.status = status;
    await writeLocal(db);
  }
}

export async function deleteEnquiry(id: string): Promise<EnquiryRecord | null> {
  const c = await collections();
  if (c) {
    const doc = await c.enquiries.findOneAndDelete(mongoIdFilter(id));
    if (!doc) return null;
    return {
      id: String(doc._id),
      type: doc.type,
      name: doc.name,
      phone: doc.phone,
      email: doc.email,
      city: doc.city,
      message: doc.message,
      details: doc.details ?? {},
      files: doc.files ?? [],
      status: doc.status ?? "new",
      createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : String(doc.createdAt),
    };
  }
  const db = await readLocal();
  const found = db.enquiries?.find((e) => e.id === id) ?? null;
  if (found) {
    db.enquiries = (db.enquiries ?? []).filter((e) => e.id !== id);
    await writeLocal(db);
  }
  return found;
}
