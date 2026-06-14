"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/mock";

type ProductCardProps = {
  product: Product;
  showNewBadge?: boolean;
};

export default function ProductCard({
  product,
  showNewBadge = false,
}: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <article className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          unoptimized
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {showNewBadge && (
          <span className="absolute left-3 top-3 bg-white px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-stone-900">
            New
          </span>
        )}
      </div>
      <div className="mt-4 space-y-3">
        <div className="space-y-1">
          <h3 className="text-sm font-medium tracking-wide text-stone-900">
            {product.name}
          </h3>
          <p className="text-sm text-stone-500">${product.price}</p>
        </div>
        <button
          type="button"
          onClick={() => addItem(product)}
          className="w-full border border-stone-300 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 transition-colors hover:border-stone-900 hover:bg-stone-900 hover:text-white"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
