import Link from "next/link";
import { newArrivals } from "@/data/mock";
import ProductRow from "@/components/ProductRow";
import ScrollReveal from "@/components/ScrollReveal";

export default function NewArrivals() {
  return (
    <section id="new-arrivals" className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <ScrollReveal className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-stone-500">
              New Arrivals
            </p>
            <h2 className="mt-3 text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
              Spring Essentials
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-500 md:text-base">
              Four adult styles and four kids sets — the latest drops for the
              season.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:items-end">
            <Link
              href="#adults"
              className="text-xs font-medium uppercase tracking-[0.2em] text-stone-600 transition-colors hover:text-stone-900"
            >
              Adults collection
            </Link>
            <Link
              href="#kids"
              className="text-xs font-medium uppercase tracking-[0.2em] text-stone-600 transition-colors hover:text-stone-900"
            >
              Kids collection
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <ProductRow products={newArrivals} showNewBadge />
        </ScrollReveal>
      </div>
    </section>
  );
}
