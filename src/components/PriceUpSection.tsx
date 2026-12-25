import { getProducts } from "@/lib/api";
import { ProductCard } from "./ProductCard";

export default async function PriceUpSection() {
  const products = await getProducts();
  const priceIncreased = products
    .filter((product) => product.change?.dir === "up")
    .slice(0, 6);

  if (priceIncreased.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-red-600 text-xs">▲</span>
        <h2 className="text-xl font-bold text-gray-900">আজ দাম বেড়েছে</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {priceIncreased.map((product, index) => (
          <ProductCard key={product.id ?? index} product={product} />
        ))}
      </div>
    </section>
  );
}
