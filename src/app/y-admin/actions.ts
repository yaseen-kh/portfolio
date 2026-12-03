"use server";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import { Admin } from "@/models/Admin";
import { createSession, destroySession } from "@/lib/session";

const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;
// Compared against when the username doesn't exist, so a wrong username takes as long as a wrong password.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);
const GENERIC = "Invalid username or password.";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const username = String(form.get("username") ?? "").trim().toLowerCase().slice(0, 60);
  const password = String(form.get("password") ?? "").slice(0, 200);
  if (!username || !password) return { error: GENERIC };

  try {
    await connectDB();
    const admin = await Admin.findOne({ username });

    if (admin?.lockUntil && admin.lockUntil > new Date()) {
      await bcrypt.compare(password, DUMMY_HASH);
      return { error: "Too many attempts. Try again in 15 minutes." };
    }

    const ok = await bcrypt.compare(password, admin?.passwordHash ?? DUMMY_HASH);
    if (!admin || !ok) {
      if (admin) {
        const fails = (admin.failedAttempts ?? 0) + 1;
        admin.failedAttempts = fails >= MAX_FAILS ? 0 : fails;
        admin.lockUntil = fails >= MAX_FAILS ? new Date(Date.now() + LOCK_MS) : null;
        await admin.save();
      }
      return { error: GENERIC };
    }

    admin.failedAttempts = 0;
    admin.lockUntil = null;
    admin.lastLoginAt = new Date();
    await admin.save();
    await createSession(String(admin._id), admin.username);
  } catch (e) {
    console.error("[admin login]", (e as Error).message);
    return { error: "Something went wrong. Try again." };
  }
  redirect("/y-admin/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/y-admin");
}
