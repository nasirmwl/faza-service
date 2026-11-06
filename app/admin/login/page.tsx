"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui";
import { signIn } from "../actions";

const input = "h-12 w-full rounded-xl border border-line bg-white px-4 text-ink outline-none focus:border-blue";

export default function LoginPage() {
  const [error, action, pending] = useActionState(signIn, "");

  return (
    <form action={action} className="mx-auto max-w-sm space-y-4 rounded-[24px] border border-line bg-white p-8">
      <h1 className="text-2xl font-extrabold">Admin sign in</h1>
      <label className="block">
        <span className="mb-1 block text-sm font-bold text-ink">Email</span>
        <input name="email" type="email" required autoComplete="username" className={input} />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-bold text-ink">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className={input} />
      </label>
      {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
      <Button type="submit" size="sm" disabled={pending} className="w-full">
        {pending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
