"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { CustomizedCarousel } from "../customized-carousel";
import type { MarketingContent } from "@/types/marketing";

interface PartnerCardProps {
  src: string;
  alt: string;
}

const PartnerCard: React.FC<PartnerCardProps> = ({ src, alt }) => (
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

export default function Partners({ items }: { items: MarketingContent[] }) {
  const t = useTranslations();

  if (items.length === 0) return null;

  const carouselItems = items.map((item) => ({
    id: item.id,
    content: (
      <PartnerCard
        src={item.image_url}
        alt={typeof item.name === "string" ? item.name : `Partner ${item.id}`}
      />
    ),
  }));

  return (
    <div className="md:py-10 sm:py-6 py-4">
      {/* Title Section */}
      <div className="text-center space-y-4 container mx-auto sm:px-0 px-4">
        <h2 className="md:text-3xl sm:text-xl text-lg font-bold text-gray-800">
          {t("index.our_partners_title")}
        </h2>
        <p className="text-lg text-gray-500 font-medium">
          {t("index.our_partners_desc")}
        </p>
      </div>

      {/* Carousel Section */}
      <div className="bg-muted sm:my-8 sm:py-6">
        <CustomizedCarousel
          items={carouselItems}
          itemBasisClass="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
          className="max-w-none rtl:flex-row-reverse"
        />
      </div>
    </div>
  );
}
