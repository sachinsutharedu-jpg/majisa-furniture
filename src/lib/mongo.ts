import "server-only";
import { MongoClient, type Collection, type Db } from "mongodb";

/**
 * MongoDB connection (MongoDB Atlas in production).
 * One client is reused across requests and hot reloads (cached on globalThis) —
 * important on Vercel serverless so we don't open a new connection per request.
 */
export type ContentDoc = { _id: string; kind: "category" | "product" | "project"; sort: number; data: Record<string, unknown>; updatedAt: Date };
export type SettingDoc = { _id: string; value: unknown; updatedAt: Date };
export type EnquiryDoc = {
  _id?: unknown;
  type: "piece" | "full_home";
  name: string;
  phone: string;
  email: string | null;
  city: string;
  message: string | null;
  details: Record<string, unknown>;
  files: { name: string; url: string }[];
  status: "new" | "contacted" | "quoted" | "won" | "lost";
  createdAt: Date;
};

const g = globalThis as unknown as { _majisaMongo?: Promise<MongoClient> };

export const mongoConfigured = () => !!process.env.MONGODB_URI;
const dbName = () => process.env.MONGODB_DB || "shree_majisa";

async function connect(): Promise<MongoClient> {
  const client = await new MongoClient(process.env.MONGODB_URI!, { maxPoolSize: 5, serverSelectionTimeoutMS: 10_000 }).connect();
  const db = client.db(dbName());
  // idempotent — safe to run on every cold start
  await Promise.all([
    db.collection("content").createIndex({ kind: 1, sort: 1 }),
    db.collection("enquiries").createIndex({ createdAt: -1 }),
  ]);
  return client;
}

/** Returns the database, or null when MONGODB_URI is not set (local test mode). */
export async function getDb(): Promise<Db | null> {
  if (!mongoConfigured()) return null;
  g._majisaMongo ??= connect().catch((e) => {
    g._majisaMongo = undefined; // allow retry on next request
    throw new Error(`Could not connect to MongoDB: ${e instanceof Error ? e.message : e}`);
  });
  return (await g._majisaMongo).db(dbName());
}

export async function collections() {
  const db = await getDb();
  if (!db) return null;
  return {
    content: db.collection<ContentDoc>("content") as Collection<ContentDoc>,
    settings: db.collection<SettingDoc>("settings") as Collection<SettingDoc>,
    enquiries: db.collection<EnquiryDoc>("enquiries") as Collection<EnquiryDoc>,
  };
}
