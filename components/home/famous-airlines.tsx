"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { CustomizedCarousel } from "../customized-carousel";
interface AirlineCardProps {
  src: string;
  alt: string;
}

const AirlineCard: React.FC<AirlineCardProps> = ({ src, alt }) => (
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

export default function FamousAirlines() {
  const t = useTranslations();

  // 💡 Define the airline data array
  const airlineData = [
    { id: 1, src: "/imgs/airline-1.png", alt: "Airline 1" },
    { id: 2, src: "/imgs/airline-2.png", alt: "Airline 2" },
    { id: 3, src: "/imgs/airline-3.png", alt: "Airline 3" },
    { id: 4, src: "/imgs/airline-4.png", alt: "Airline 4" },
    { id: 5, src: "/imgs/airline-5.png", alt: "Airline 5" },
    { id: 6, src: "/imgs/airline-6.png", alt: "Airline 6" },
  
  ];

  const carouselItems = airlineData.map((item) => ({
    id: item.id,
    content: <AirlineCard src={item.src} alt={item.alt} />,
  }));

  return (
    <div className="md:py-10 sm:py-6 py-4">
      {/* Title Section */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">
          {t("index.famous_airlines_title")}
        </h2>
        <p className="text-lg text-gray-500 font-medium">
          {t("index.famous_airlines_desc")}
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