"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING_THRESHOLD = 150;

export default function CartPage() {
  const { items, itemCount, subtotal, removeItem, updateQuantity } = useCart();

  const shippingNote =
    subtotal >= FREE_SHIPPING_THRESHOLD
      ? "You qualify for free shipping."
      : `Add $${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(0)} more for free shipping.`;

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center md:px-8">
        <h1 className="text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
          Your Cart
        </h1>
        <p className="mt-4 text-sm text-stone-500">Your cart is empty.</p>
        <Link
          href="/#new-arrivals"
          className="mt-8 inline-flex border border-stone-900 px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 transition-colors hover:bg-stone-900 hover:text-white"
        >
          Shop new arrivals
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <h1 className="text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
        Your Cart ({itemCount})
      </h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_320px]">
        <ul className="divide-y divide-stone-200 border-t border-stone-200">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-5 py-6">
              <div className="relative h-32 w-24 shrink-0 overflow-hidden bg-stone-100 sm:h-36 sm:w-28">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  unoptimized
                  sizes="112px"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-stone-900 sm:text-base">
                    {product.name}
                  </p>
                  <p className="mt-1 text-sm capitalize text-stone-500">
                    {product.category}
                  </p>
                  <p className="mt-2 text-sm text-stone-900">${product.price}</p>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    className="mt-3 text-xs uppercase tracking-[0.1em] text-stone-400 hover:text-stone-900"
                  >
                    Remove
                  </button>
                </div>
                <div className="mt-4 flex items-center gap-3 sm:mt-0">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="inline-flex h-9 w-9 items-center justify-center border border-stone-300 text-stone-700 hover:border-stone-900"
                    aria-label={`Decrease quantity of ${product.name}`}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="inline-flex h-9 w-9 items-center justify-center border border-stone-300 text-stone-700 hover:border-stone-900"
                    aria-label={`Increase quantity of ${product.name}`}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit border border-stone-200 p-6">
          <p className="text-xs text-stone-500">{shippingNote}</p>
          <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-6">
            <span className="text-sm uppercase tracking-[0.15em] text-stone-600">
              Subtotal
            </span>
            <span className="text-xl font-medium text-stone-900">
              ${subtotal.toFixed(0)}
            </span>
          </div>
          <Link
            href="/checkout"
            className="mt-6 block w-full bg-stone-900 py-3 text-center text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-stone-700"
          >
            Checkout
          </Link>
          <Link
            href="/"
            className="mt-3 block text-center text-xs uppercase tracking-[0.15em] text-stone-500 hover:text-stone-900"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}
