import dns from "node:dns";
import mongoose from "mongoose";

// Local resolvers often refuse SRV lookups (querySrv ECONNREFUSED); use public DNS instead.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
const g = globalThis as unknown as { _mongoose?: Cache };
const cache: Cache = (g._mongoose ??= { conn: null, promise: null });

export function hasDb() {
  const u = process.env.MONGODB_URI;
  return !!u && !u.includes("<password>");
}

export async function connectDB() {
  if (!hasDb()) throw new Error("MONGODB_URI is not configured");
  if (cache.conn) return cache.conn;
  cache.promise ??= mongoose.connect(process.env.MONGODB_URI!, {
    bufferCommands: false,
    serverSelectionTimeoutMS: 8000,
  });
  try {
    cache.conn = await cache.promise;
  } catch (e) {
    cache.promise = null;
    throw e;
  }
  return cache.conn;
}
