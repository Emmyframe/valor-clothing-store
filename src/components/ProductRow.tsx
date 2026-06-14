"use client";

import type { Product } from "@/data/mock";
import ProductCard from "@/components/ProductCard";
import { cn } from "@/lib/utils";

type ProductRowProps = {
  products: Product[];
  showNewBadge?: boolean;
  desktopGridClassName?: string;
};

export default function ProductRow({
  products,
  showNewBadge = false,
  desktopGridClassName = "md:grid-cols-4",
}: ProductRowProps) {
  return (
    <>
      <div className="product-scroll -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 md:hidden">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[72%] shrink-0 snap-start sm:w-[46%]"
          >
            <ProductCard product={product} showNewBadge={showNewBadge} />
          </div>
        ))}
      </div>

      <div
        className={cn(
          "hidden gap-x-5 gap-y-10 md:grid md:gap-x-6 md:gap-y-12",
          desktopGridClassName,
        )}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            showNewBadge={showNewBadge}
          />
        ))}
      </div>
    </>
  );
}
