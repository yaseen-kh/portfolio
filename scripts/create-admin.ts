// Usage: npm run create-admin -- <username> [password]
// Creates or resets an admin. With no password given, a strong random one is generated and printed once.
import dns from "node:dns";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { Admin } from "../src/models/Admin";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function main() {
  const username = (process.argv[2] ?? "").trim().toLowerCase();
  if (!username) throw new Error("Usage: npm run create-admin -- <username> [password]");
  const password = process.argv[3] ?? crypto.randomBytes(12).toString("base64url");
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI missing");
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  const passwordHash = await bcrypt.hash(password, 12);
  await Admin.updateOne({ username }, { $set: { username, passwordHash, failedAttempts: 0, lockUntil: null } }, { upsert: true });
  console.log("Admin ready.\n  username: " + username + "\n  password: " + password);
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e.message); process.exit(1); });
