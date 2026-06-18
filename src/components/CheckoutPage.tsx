"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CreditCard, Smartphone } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PAYMENT_METHODS, type PaymentMethod } from "@/lib/stripe";

const FREE_SHIPPING_THRESHOLD = 150;

const PAYMENT_ICONS: Record<PaymentMethod, typeof CreditCard> = {
  card: CreditCard,
  apple_pay: Smartphone,
  google_pay: Smartphone,
};

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : Math.round(subtotal * 0.08);
  const total = subtotal + shipping;

  async function handleCheckout() {
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ product, quantity }) => ({
            productId: product.id,
            quantity,
          })),
          paymentMethod,
        }),
      });

      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        setError(data.error ?? "Could not start checkout.");
        return;
      }

      window.location.href = data.url;
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center md:px-8">
        <h1 className="text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
          Checkout
        </h1>
        <p className="mt-4 text-sm text-stone-500">
          Add items to your cart before checking out.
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

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <h1 className="text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
        Checkout
      </h1>
      <p className="mt-2 text-sm text-stone-500">
        Review your order and choose how you want to pay.
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-10">
          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-stone-900">
              Order summary
            </h2>
            <ul className="mt-4 divide-y divide-stone-200 border-t border-stone-200">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-stone-100">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      unoptimized
                      sizes="64px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-stone-900">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs text-stone-500">
                        Qty {quantity}
                      </p>
                    </div>
                    <p className="text-sm text-stone-900">
                      ${(product.price * quantity).toFixed(0)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-stone-900">
              Payment method
            </h2>
            <p className="mt-2 text-sm text-stone-500">
              Select how you would like to pay. You will complete payment on our
              secure checkout page.
            </p>
            <div className="mt-4 space-y-3">
              {PAYMENT_METHODS.map((method) => {
                const Icon = PAYMENT_ICONS[method.id];
                const selected = paymentMethod === method.id;

                return (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-start gap-4 border p-4 transition-colors ${
                      selected
                        ? "border-stone-900 bg-stone-50"
                        : "border-stone-200 hover:border-stone-400"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment_method"
                      value={method.id}
                      checked={selected}
                      onChange={() => setPaymentMethod(method.id)}
                      className="mt-1"
                    />
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-stone-700" />
                    <div>
                      <p className="text-sm font-medium text-stone-900">
                        {method.label}
                      </p>
                      <p className="mt-1 text-xs text-stone-500">
                        {method.description}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="h-fit border border-stone-200 p-6">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(0)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? "Free" : `$${shipping.toFixed(0)}`}
              </span>
            </div>
            {subtotal < FREE_SHIPPING_THRESHOLD && (
              <p className="text-xs text-stone-500">
                Free shipping on orders over ${FREE_SHIPPING_THRESHOLD}
              </p>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-6">
            <span className="text-sm uppercase tracking-[0.15em] text-stone-600">
              Total
            </span>
            <span className="text-xl font-medium text-stone-900">
              ${total.toFixed(0)}
            </span>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handleCheckout}
            disabled={loading}
            className="mt-6 w-full bg-stone-900 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-stone-700 disabled:opacity-60"
          >
            {loading ? "Redirecting…" : "Pay now"}
          </button>

          <Link
            href="/cart"
            className="mt-3 block text-center text-xs uppercase tracking-[0.15em] text-stone-500 hover:text-stone-900"
          >
            Back to cart
          </Link>
        </aside>
      </div>
    </section>
  );
}
