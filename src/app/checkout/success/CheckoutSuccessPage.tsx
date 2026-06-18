"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center md:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.35em] text-stone-500">
        Order confirmed
      </p>
      <h1 className="mt-4 text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
        Thank you for your order
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-stone-500">
        Your payment was successful. A confirmation email will be sent shortly.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex border border-stone-900 px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 transition-colors hover:bg-stone-900 hover:text-white"
      >
        Continue shopping
      </Link>
    </section>
  );
}
