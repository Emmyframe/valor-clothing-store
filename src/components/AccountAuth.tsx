"use client";

import { useState } from "react";
import LoginForm from "@/components/LoginForm";
import SignUpForm from "@/components/SignUpForm";

type AccountAuthProps = {
  next?: string;
};

export default function AccountAuth({ next = "/" }: AccountAuthProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.35em] text-stone-500">
        Account
      </p>
      <h1 className="mt-3 text-2xl font-light tracking-tight text-stone-900 md:text-3xl">
        {mode === "signin" ? "Welcome back" : "Join Valor"}
      </h1>
      <p className="mt-3 text-sm text-stone-500">
        {mode === "signin"
          ? "Sign in to access the Valor store."
          : "Create an account to shop our collections."}
      </p>

      <div className="mt-8 flex gap-6 border-b border-stone-200">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={`pb-3 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
            mode === "signin"
              ? "border-b border-stone-900 text-stone-900"
              : "text-stone-400 hover:text-stone-600"
          }`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`pb-3 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
            mode === "signup"
              ? "border-b border-stone-900 text-stone-900"
              : "text-stone-400 hover:text-stone-600"
          }`}
        >
          Create account
        </button>
      </div>

      <div className="mt-8 max-w-md">
        {mode === "signin" ? (
          <LoginForm redirectTo={next} />
        ) : (
          <SignUpForm redirectTo={next} />
        )}
      </div>
    </div>
  );
}
