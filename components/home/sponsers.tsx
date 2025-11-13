"use client";
import Image from "next/image";
import { CustomizedCarousel } from "../customized-carousel";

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
      className="w-auto max-h-10 opacity-60 transition-opacity duration-300 hover:opacity-100"
    />
  </div>
);

export default function Sponsers() {
  const sponsorData = [
    { id: 1, src: "/imgs/sponser-1.svg", alt: "Sponsor 1" },
    { id: 2, src: "/imgs/sponser-2.svg", alt: "Sponsor 2" },
    { id: 3, src: "/imgs/sponser-3.svg", alt: "Sponsor 3" },
    { id: 4, src: "/imgs/sponser-4.svg", alt: "Sponsor 4" },
    { id: 5, src: "/imgs/sponser-5.svg", alt: "Sponsor 5" },
    // { id: 6, src: "/imgs/sponser-1.svg", alt: "Sponsor 6" },
    // { id: 7, src: "/imgs/sponser-2.svg", alt: "Sponsor 7" },
  ];

  const carouselItems = sponsorData.map((item) => ({
    id: item.id,
    content: <SponsorCard src={item.src} alt={item.alt} />,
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
