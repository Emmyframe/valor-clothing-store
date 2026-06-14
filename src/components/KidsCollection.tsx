import { kidsCollection } from "@/data/mock";
import ProductRow from "@/components/ProductRow";
import ScrollReveal from "@/components/ScrollReveal";

export default function KidsCollection() {
  return (
    <section id="kids" className="border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <ScrollReveal className="mb-10 sm:mb-14">
          <h2 className="text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
            {kidsCollection.eyebrow}
          </h2>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <ProductRow
            products={kidsCollection.products}
            desktopGridClassName="md:grid-cols-3 lg:grid-cols-5"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
