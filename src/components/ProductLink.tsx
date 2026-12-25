import Link from "next/link";
import { getCategories } from "@/lib/api";

const ProductLink = async () => {
  "use cache";

  const categories = await getCategories();

  return (
    <nav className="bg-gray-200 border-t border-gray-100 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-6 overflow-x-auto scrollbar-none">
        {categories.map((category, index) => (
          <Link
            key={category.id || index}
            href={`/category/${category.slug}`}
            className="flex items-center gap-2 text-gray-700 font-medium text-sm hover:text-[#0f8a42] transition-colors whitespace-nowrap"
          >
            {category.icon && <span className="text-base">{category.icon}</span>}
            <span>{category.nameBn}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default ProductLink;
