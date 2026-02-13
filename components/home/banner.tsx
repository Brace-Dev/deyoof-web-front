import Image from "next/image";
import type { MarketingContent } from "@/types/marketing";

export default function Banner({ items }: { items: MarketingContent[] }) {
  if (items.length === 0) return null;

  const banner = items[0];

  return (
    <div className="container md:py-10 sm:py-6 py-4 mx-auto sm:px-0 px-4">
      <Image
        loading="lazy"
        src={banner.image_url}
        alt={typeof banner.name === "string" ? banner.name : ""}
        width={800}
        height={800}
        className="w-full object-contain max-h-52"
      />
    </div>
  );
}
