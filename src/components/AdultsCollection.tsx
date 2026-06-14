import { adultsCollection } from "@/data/mock";
import ProductRow from "@/components/ProductRow";
import ScrollReveal from "@/components/ScrollReveal";

export default function AdultsCollection() {
  return (
    <section id="adults" className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <ScrollReveal className="mb-10 sm:mb-14">
          <h2 className="text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
            {adultsCollection.eyebrow}
          </h2>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <ProductRow
            products={adultsCollection.products}
            desktopGridClassName="md:grid-cols-3 lg:grid-cols-6"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
