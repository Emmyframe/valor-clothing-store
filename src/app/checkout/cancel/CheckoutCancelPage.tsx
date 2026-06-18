import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center md:px-8">
      <h1 className="text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
        Checkout cancelled
      </h1>
      <p className="mt-4 text-sm text-stone-500">
        Your cart is still saved. You can return and try again when ready.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/checkout"
          className="inline-flex border border-stone-900 px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 transition-colors hover:bg-stone-900 hover:text-white"
        >
          Return to checkout
        </Link>
        <Link
          href="/cart"
          className="inline-flex border border-stone-300 px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] text-stone-700"
        >
          View cart
        </Link>
      </div>
    </section>
  );
}
