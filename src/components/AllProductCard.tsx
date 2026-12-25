import { getProducts } from "@/lib/api";
import { toBengali } from "@/lib/format";
import { ProductCard } from "./ProductCard";

export default async function AllProductCard() {
  const products = await getProducts();

  return (
    <section
      id="all-products"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6"
    >
      <h2 className="text-3xl font-bold text-gray-900">সব পণ্য</h2>
      <p className="text-xl font-bold text-gray-800 mt-3 mb-4">
        মোট {toBengali(products.length)}টি পণ্য দেখানো হচ্ছে
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product, index) => (
          <ProductCard key={product.id ?? index} product={product} />
        ))}
      </div>
    </section>
  );
}
