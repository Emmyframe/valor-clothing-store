"use client";

import AuthNav from "@/components/AuthNav";
import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { navLinks, siteConfig } from "@/data/mock";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, openCart } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[4.5rem] md:px-8">
        {/* Left — mobile menu + desktop search */}
        <div className="flex w-24 items-center gap-1 md:w-28">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center text-stone-700 hover:text-stone-900 md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="hidden h-10 w-10 items-center justify-center text-stone-500 hover:text-stone-900 md:inline-flex"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
        </div>

        {/* Center — brand (Preline center-aligned ecommerce navbar pattern) */}
        <Link
          href="/"
          className="text-lg font-semibold tracking-[0.4em] text-stone-900 md:text-xl"
        >
          {siteConfig.name.toUpperCase()}
        </Link>

        {/* Right — nav links + actions */}
        <div className="flex w-24 items-center justify-end gap-1 md:w-auto md:gap-6">
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.2em] text-stone-600 transition-colors hover:text-stone-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <AuthNav />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-stone-500 hover:text-stone-900 md:hidden"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-10 w-10 items-center justify-center text-stone-500 hover:text-stone-900"
            aria-label={`Shopping cart${itemCount > 0 ? `, ${itemCount} items` : ""}`}
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-stone-900 px-1 text-[10px] font-medium text-white">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer (Fashion-Ecommerce responsive navbar pattern) */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          mobileOpen ? "visible" : "invisible",
        )}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className={cn(
            "absolute inset-0 bg-stone-900/40 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu overlay"
        />
        <div
          className={cn(
            "absolute left-0 top-0 flex h-full w-[min(100%,20rem)] flex-col bg-white shadow-xl transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
            <span className="text-sm font-semibold tracking-[0.35em]">
              {siteConfig.name.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center text-stone-600"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 p-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium uppercase tracking-[0.15em] text-stone-800 hover:bg-stone-50"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium uppercase tracking-[0.15em] text-stone-800 hover:bg-stone-50"
            >
              Account
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
