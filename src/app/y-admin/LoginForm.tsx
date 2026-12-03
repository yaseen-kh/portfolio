"use client";
import { useActionState } from "react";
import { login, type LoginState } from "./actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="adm-login">
      <h1>Admin</h1>
      <input name="username" placeholder="Username" autoComplete="username" required maxLength={60} autoFocus />
      <input name="password" type="password" placeholder="Password" autoComplete="current-password" required maxLength={200} />
      {state.error && <p className="adm-err">{state.error}</p>}
      <button disabled={pending}>{pending ? "Signing in..." : "Sign in"}</button>
    </form>
  );
}
