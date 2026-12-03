// Usage: npm run seed   (upserts every project from src/data/projects.seed.json by slug)
import dns from "node:dns";
import mongoose from "mongoose";
import seed from "../src/data/projects.seed.json";
import { Project } from "../src/models/Project";

// Local resolvers often refuse SRV lookups (querySrv ECONNREFUSED); use public DNS instead.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes("<password>")) throw new Error("Set MONGODB_URI in .env.local first");
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  for (const p of seed as any[]) {
    await Project.updateOne({ slug: p.slug }, { $set: p }, { upsert: true });
    console.log("upserted", p.slug);
  }
  console.log("total in DB:", await Project.countDocuments());
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e.message); process.exit(1); });
