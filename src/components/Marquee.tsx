import { getProducts } from "@/lib/api";
import { MarqueeWrapper } from "./MarqueeWrapper";

const Marquee = async () => {
  "use cache";

  const headlines = await getProducts();

  if (headlines.length === 0) {
    return null;
  }

  return (
    <div className="bg-[#0f8a42]/10 py-2 border-b border-gray-200 overflow-hidden">
      <MarqueeWrapper items={headlines} />
    </div>
  );
};

export default Marquee;
