"use client";
import Image from "next/image";
import { CustomizedCarousel } from "../customized-carousel";
import type { MarketingContent } from "@/types/marketing";

interface SponsorCardProps {
  src: string;
  alt: string;
}

const SponsorCard: React.FC<SponsorCardProps> = ({ src, alt }) => (
  <div className="flex items-center justify-center h-full w-full py-4 px-2">
    <Image
      src={src}
      alt={alt}
      width={1000}
      height={1000}
      loading="lazy"
      className="w-full max-h-32 object-contain opacity-80 transition-opacity duration-300 hover:opacity-100"
    />
  </div>
);

export default function Sponsers({ items }: { items: MarketingContent[] }) {
  if (items.length === 0) return null;

  const carouselItems = items.map((item) => ({
    id: item.id,
    content: (
      <SponsorCard
        src={item.image_url}
        alt={typeof item.name === "string" ? item.name : `Sponsor ${item.id}`}
      />
    ),
  }));

  return (
    <div className="md:py-10 sm:py-6 py-4">
      <CustomizedCarousel
        items={carouselItems}
        itemBasisClass="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/5"
        className="max-w-none rtl:flex-row-reverse"
      />
    </div>
  );
}
