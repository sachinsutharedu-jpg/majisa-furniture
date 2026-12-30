// Backup the whole MongoDB database (content, settings, enquiries) to a JSON file.
// Usage:  npm run backup            → backups/backup-YYYY-MM-DD_HH-MM.json
// Uses MONGODB_URI / MONGODB_DB from .env.local. ⚠ The file contains secrets (Google Drive token) — keep it private.
import mongodb from "mongodb"; // CommonJS package → default import
const { MongoClient, BSON } = mongodb;
const { EJSON } = BSON;
import fs from "fs";
import path from "path";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set (add it to .env.local).");
  process.exit(1);
}
const client = await new MongoClient(uri).connect();
try {
  const db = client.db(process.env.MONGODB_DB || "shree_majisa");
  const data = {};
  for (const name of ["content", "settings", "enquiries"]) data[name] = await db.collection(name).find().toArray();

  const stamp = new Date().toISOString().slice(0, 16).replace("T", "_").replace(":", "-");
  const dir = path.join(process.cwd(), "backups");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `backup-${stamp}.json`);
  fs.writeFileSync(file, EJSON.stringify({ createdAt: new Date(), db: db.databaseName, data }, null, 2, { relaxed: false }));
  console.log(`✔ Backup saved: ${file}`);
  console.log(`  content: ${data.content.length} · settings: ${data.settings.length} · enquiries: ${data.enquiries.length}`);
  console.log("  Photos are not inside this file — they stay in Google Drive (\"Shree Majisa Website\" folder).");
} finally {
  await client.close();
}
