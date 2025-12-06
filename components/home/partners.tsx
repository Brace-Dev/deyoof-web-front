"use client"; 

import { useTranslations } from "next-intl";
import Image from "next/image";
import { CustomizedCarousel } from "../customized-carousel"; // 1. Import the carousel component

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
      className="w-auto max-h-12 object-contain opacity-80 transition-opacity duration-300 hover:opacity-100"
    />
  </div>
);

export default function Partners() {
  const t = useTranslations();

  const partnerData = [
    { id: 1, src: "/imgs/partner-1.png", alt: "Partner 1" },
    { id: 2, src: "/imgs/partner-2.png", alt: "Partner 2" },
    { id: 3, src: "/imgs/partner-3.png", alt: "Partner 3" },
    { id: 4, src: "/imgs/partner-4.png", alt: "Partner 4" },
    { id: 5, src: "/imgs/partner-5.png", alt: "Partner 5" },
    { id: 6, src: "/imgs/partner-6.png", alt: "Partner 6" },
  ];

  const carouselItems = partnerData.map((item) => ({
    id: item.id,
    content: <PartnerCard src={item.src} alt={item.alt} />,
  }));

  return (
    <div className="md:py-10 sm:py-6 py-4">
      {/* Title Section */}
      <div className="text-center space-y-4 container mx-auto sm:px-0 px-4">
        <h2 className="text-3xl font-bold text-gray-800">
          {t("index.our_partners_title")}
        </h2>
        <p className="text-lg text-gray-500 font-medium">
          {t("index.our_partners_desc")}
        </p>
      </div>
      
      {/* Carousel Section */}
      <div className="bg-muted my-8 py-6">
        <CustomizedCarousel
          items={carouselItems}
          itemBasisClass="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6" 
          className="max-w-none rtl:flex-row-reverse"
        />
      </div>
    </div>
  );
}