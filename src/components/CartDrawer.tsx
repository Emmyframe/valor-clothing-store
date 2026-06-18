"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 150;

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
  } = useCart();

  const shippingNote =
    subtotal >= FREE_SHIPPING_THRESHOLD
      ? "You qualify for free shipping."
      : `Add $${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(0)} more for free shipping.`;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60]",
        isOpen ? "visible" : "invisible",
      )}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        className={cn(
          "absolute inset-0 bg-stone-900/40 transition-opacity",
          isOpen ? "opacity-100" : "opacity-0",
        )}
        onClick={closeCart}
        aria-label="Close cart overlay"
      />
      <aside
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-xl transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-stone-700" />
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-stone-900">
              Your Cart ({itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="inline-flex h-9 w-9 items-center justify-center text-stone-600 hover:text-stone-900"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="mb-4 h-10 w-10 text-stone-300" />
            <p className="text-sm font-medium text-stone-900">Your cart is empty</p>
            <p className="mt-2 text-sm text-stone-500">
              Add items from New Arrivals or our collections.
            </p>
            <button
              type="button"
              onClick={closeCart}
              className="mt-6 border border-stone-900 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 transition-colors hover:bg-stone-900 hover:text-white"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-stone-100">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      unoptimized
                      sizes="80px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-stone-900">
                          {product.name}
                        </p>
                        <p className="mt-1 text-sm text-stone-500">
                          ${product.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="text-xs uppercase tracking-[0.1em] text-stone-400 hover:text-stone-900"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(product.id, quantity - 1)
                        }
                        className="inline-flex h-8 w-8 items-center justify-center border border-stone-300 text-stone-700 hover:border-stone-900"
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm text-stone-900">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(product.id, quantity + 1)
                        }
                        className="inline-flex h-8 w-8 items-center justify-center border border-stone-300 text-stone-700 hover:border-stone-900"
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-stone-200 px-5 py-5">
              <p className="text-xs text-stone-500">{shippingNote}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.15em] text-stone-600">
                  Subtotal
                </span>
                <span className="text-lg font-medium text-stone-900">
                  ${subtotal.toFixed(0)}
                </span>
              </div>
              <Link
                href="/cart"
                onClick={closeCart}
                className="mt-4 block w-full border border-stone-300 py-3 text-center text-xs font-medium uppercase tracking-[0.15em] text-stone-900 transition-colors hover:border-stone-900"
              >
                View cart
              </Link>
          <Link
            href="/checkout"
            onClick={closeCart}
            className="mt-3 w-full bg-stone-900 py-3 text-center text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-stone-700"
          >
            Checkout
          </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
