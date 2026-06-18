"use client";

import { useActionState } from "react";
import { signUp } from "@/app/account/actions";

type SignUpFormProps = {
  redirectTo?: string;
};

type SignUpState = {
  error?: string;
  success?: string;
  needsConfirmation?: boolean;
} | null;

export default function SignUpForm({ redirectTo = "/" }: SignUpFormProps) {
  const [state, formAction, pending] = useActionState(
    async (_prev: SignUpState, formData: FormData) => {
      return (await signUp(formData)) ?? null;
    },
    null,
  );

  if (state?.needsConfirmation && state.success) {
    return (
      <div className="rounded-sm border border-stone-200 bg-stone-50 px-5 py-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone-900">
          Confirm your email
        </p>
        <p className="mt-3 text-sm leading-relaxed text-stone-600">
          {state.success}
        </p>
        <p className="mt-3 text-xs text-stone-500">
          After you confirm, you will be signed in automatically and returned to
          the store.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="redirect" value={redirectTo} />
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
