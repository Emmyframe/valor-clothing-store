"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User as SupabaseUser } from "@supabase/supabase-js";

export default function AuthNav() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      setReady(true);
      return;
    }

    let supabase;
    try {
      supabase = createClient();
    } catch {
      setReady(true);
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <Link
      href="/account"
      className="inline-flex h-10 w-10 items-center justify-center text-stone-500 transition-colors hover:text-stone-900"
      aria-label={user ? "Your account" : "Account"}
    >
      <User className={`h-5 w-5 ${ready ? "" : "opacity-40"}`} />
    </Link>
  );
}
