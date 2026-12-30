// Restore a backup made by `npm run backup`.
// Usage:  npm run restore -- backups/backup-2027-01-01_10-00.json --yes
// ⚠ Replaces ALL categories/products/projects and settings with the backup.
//   Enquiries are merged (existing ones are kept, missing ones are added back).
import mongodb from "mongodb"; // CommonJS package → default import
const { MongoClient, BSON } = mongodb;
const { EJSON } = BSON;
import fs from "fs";

const [file, confirm] = process.argv.slice(2);
if (!file || confirm !== "--yes") {
  console.error("Usage: npm run restore -- <backup-file.json> --yes");
  process.exit(1);
}
const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set (add it to .env.local).");
  process.exit(1);
}
const { data } = EJSON.parse(fs.readFileSync(file, "utf8"));
const client = await new MongoClient(uri).connect();
try {
  const db = client.db(process.env.MONGODB_DB || "shree_majisa");
  for (const name of ["content", "settings"]) {
    await db.collection(name).deleteMany({});
    if (data[name]?.length) await db.collection(name).insertMany(data[name]);
    console.log(`✔ ${name}: restored ${data[name]?.length ?? 0}`);
  }
  let added = 0;
  for (const e of data.enquiries ?? []) {
    const r = await db.collection("enquiries").updateOne({ _id: e._id }, { $setOnInsert: e }, { upsert: true });
    added += r.upsertedCount;
  }
  console.log(`✔ enquiries: ${added} added back`);
  console.log("Done. Open the website — changes may take up to a few minutes to appear (or save anything in the admin to refresh instantly).");
} finally {
  await client.close();
}
