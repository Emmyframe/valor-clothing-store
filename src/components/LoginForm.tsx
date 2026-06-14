"use client";

import { useActionState } from "react";
import { signIn } from "@/app/account/actions";
type AuthFormProps = {
  redirectTo?: string;
};

export default function LoginForm({ redirectTo = "/account" }: AuthFormProps) {
  const [state, formAction, pending] = useActionState(
    async (_prev: { error?: string } | null, formData: FormData) => {
      return (await signIn(formData)) ?? null;
    },
    null,
  );

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="redirect" value={redirectTo} />

      <div>
        <label
          htmlFor="email"
          className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
        />
      </div>

      {state?.error && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-stone-900 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-stone-700 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>  );
}
