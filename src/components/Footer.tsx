import Link from "next/link";
import { footerLinks, siteConfig } from "@/data/mock";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        {/* Epic nextjs-ecommerce-starter multi-column footer pattern */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <p className="text-sm font-semibold tracking-[0.35em] text-stone-900">
              {siteConfig.name.toUpperCase()}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">
              {siteConfig.tagline}
            </p>
            <div className="mt-6 flex gap-4 text-xs font-medium uppercase tracking-[0.15em] text-stone-400">
              <a href="#" className="transition-colors hover:text-stone-900">
                Instagram
              </a>
              <a href="#" className="transition-colors hover:text-stone-900">
                TikTok
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone-900">
              Shop
            </p>
            <ul className="mt-4 space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-500 transition-colors hover:text-stone-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone-900">
              Company
            </p>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-500 transition-colors hover:text-stone-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone-900">
              Legal
            </p>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-500 transition-colors hover:text-stone-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter strip */}
        <div className="mt-14 border-t border-stone-200 pt-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-stone-900">
                Join the Valor list
              </p>
              <p className="mt-1 text-sm text-stone-500">
                Early access to new collections and exclusive offers.
              </p>
            </div>
            <form className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 outline-none placeholder:text-stone-400 focus:border-stone-900"
              />
              <button
                type="submit"
                className="bg-stone-900 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-stone-700"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <p className="mt-10 text-xs text-stone-400">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
