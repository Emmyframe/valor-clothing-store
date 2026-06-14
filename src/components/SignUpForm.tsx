"use client";

import { useActionState } from "react";
import { signUp } from "@/app/account/actions";
export default function SignUpForm() {
  const [state, formAction, pending] = useActionState(
    async (_prev: { error?: string } | null, formData: FormData) => {
      return (await signUp(formData)) ?? null;
    },
    null,
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label
          htmlFor="full_name"
          className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
        >
          Full name
        </label>
        <input
          id="full_name"
          name="full_name"
          type="text"
          required
          autoComplete="name"
          className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
        />
      </div>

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
          minLength={8}
          autoComplete="new-password"
          className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
        />
        <p className="mt-1 text-xs text-stone-400">Minimum 8 characters</p>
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
        {pending ? "Creating account…" : "Create account"}
      </button>
    </form>  );
}
