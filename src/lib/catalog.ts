import {
  adultsCollection,
  kidsCollection,
  newArrivals,
  type Product,
} from "@/data/mock";

export function getAllProducts(): Product[] {
  return [
    ...adultsCollection.products,
    ...kidsCollection.products,
    ...newArrivals,
  ];
}

export function getProductById(id: string): Product | undefined {
  return getAllProducts().find((product) => product.id === id);
}
