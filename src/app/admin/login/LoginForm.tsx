"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { login } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  const cls = "w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-wood focus:ring-2 focus:ring-wood/20";
  return (
    <form action={action} className="mt-8 space-y-4">
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Email</span>
        <input key={state?.email ?? ""} name="email" type="email" autoComplete="username" required defaultValue={state?.email} className={cls} />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Password</span>
        <input name="password" type="password" autoComplete="current-password" required className={cls} />
      </label>
      {state?.error && <p className="text-sm text-red-600" role="alert">{state.error}</p>}
      <button disabled={pending} className="flex w-full items-center justify-center gap-2 rounded-full bg-wood py-3 text-sm font-semibold text-white hover:bg-wood-dark disabled:opacity-60">
        {pending && <Loader2 className="h-4 w-4 animate-spin" />} Sign in
      </button>
    </form>
  );
}
