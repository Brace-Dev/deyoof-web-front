"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { CustomizedCarousel } from "../customized-carousel"; // Assuming path is correct
import Image from "next/image";
import { ArrowLeft, Heart, Star } from "lucide-react";
import Link from "next/link";

// ----------------------------------------
// 1. Define the specific Card Component
// ----------------------------------------

interface OfferCardProps {
  imgSrc: string;
  title: string;
  desc: string;
  rate: number;
  location: string;
  price: number;
}

const OfferCard: React.FC<OfferCardProps> = ({
  imgSrc,
  title,
  rate,
  desc,
  location,
  price,
}) => (
  <div className="group relative overflow-hidden rounded-xl h-full w-full ">
    {/* Image Container */}
    <div className="relative overflow-hidden">
      <div className="relative w-full aspect-4/3 overflow-hidden">
        <Heart className="absolute top-4 start-4 z-50 text-white fill-black/20" />
        <Image
          src={imgSrc}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110 rounded-lg"
        />
      </div>
      {/* Content Overlay */}
      <div className="py-4 relative z-50 h-full flex flex-col justify-end">
        {/* Title and Button Wrapper (Bottom) */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between gap-4 items-center">
            {/* Title */}
            <h3 className="text-md font-bold text-black mb-1">{title}</h3>
            <div className="flex gap-2 items-center">
              <span className="text-yellow-500">{rate}</span>
              <Star className="size-5 fill-yellow-500 text-yellow-500" />
            </div>
          </div>
          <p>{desc}</p>
          <p className="underline">{location}</p>
          <p>
            <span>في الليلة :</span>
            {price}IQD
          </p>
        </div>
      </div>
    </div>
  </div>
);

// ----------------------------------------
// 2. Main Component
// ----------------------------------------

export default function ExclusiveOffers() {
  const t = useTranslations();

  // 💡 Sample data for offers
  const rawData = [
    {
      id: 1,
      title: "فندق بابليون روتانا - فندق ومنتجع 5 نجوم",
      desc: "فندق و منتجع سياحي 5 نجوم",
      rate: 4,
      location: "شارع الكرّادة الجادرية, بغداد العراق",
      price: 2300,
      img: "/imgs/place.png",
    },
    {
      id: 2,
      title: "فندق بابليون روتانا - فندق ومنتجع 5 نجوم",
      desc: "فندق و منتجع سياحي 5 نجوم",
      rate: 4,
      location: "شارع الكرّادة الجادرية, بغداد العراق",
      price: 2300,
      img: "/imgs/place.png",
    },
    {
      id: 3,
      title: "فندق بابليون روتانا - فندق ومنتجع 5 نجوم",
      desc: "فندق و منتجع سياحي 5 نجوم",
      rate: 4,
      location: "شارع الكرّادة الجادرية, بغداد العراق",
      price: 2300,
      img: "/imgs/place.png",
    },
    {
      id: 4,
      title: "فندق بابليون روتانا - فندق ومنتجع 5 نجوم",
      desc: "فندق و منتجع سياحي 5 نجوم",
      rate: 4,
      location: "شارع الكرّادة الجادرية, بغداد العراق",
      price: 2300,
      img: "/imgs/place.png",
    },
    {
      id: 5,
      title: "فندق بابليون روتانا - فندق ومنتجع 5 نجوم",
      desc: "فندق و منتجع سياحي 5 نجوم",
      rate: 4,
      location: "شارع الكرّادة الجادرية, بغداد العراق",
      price: 2300,
      img: "/imgs/place.png",
    },
    {
      id: 6,
      title: "فندق بابليون روتانا - فندق ومنتجع 5 نجوم",
      desc: "فندق و منتجع سياحي 5 نجوم",
      rate: 4,
      location: "شارع الكرّادة الجادرية, بغداد العراق",
      price: 2300,
      img: "/imgs/place.png",
    },
  ];

  // Map raw data to the structure expected by CustomizedCarousel
  const carouselItems = rawData.map((item) => ({
    id: item.id,
    content: (
      <OfferCard
        imgSrc={item.img}
        title={item.title}
        desc={item.desc}
        rate={item.rate}
        location={item.location}
        price={item.price}
      />
    ),
  }));
  const [tab, setTab] = React.useState("best_offers");
  const tabs = [
    {
      value: "best_offers",
      title: "best_offers",
    },
    {
      value: "hotels",
      title: "hotels",
    },
    {
      value: "resorts",
      title: "resorts",
    },
    {
      value: "tourist_apartments",
      title: "tourist_apartments",
    },
  ];

  return (
    <div className="md:py-10 sm:py-6 py-4">
      <h2 className="text-4xl font-bold text-gray-600 text-center pb-8">
        {t("index.exclusive_offers", { defaultMessage: "العروض الحصرية" })}
      </h2>
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {tabs.map((el) => (
          <div
            key={el.value}
            onClick={() => setTab(el.value)}
            className={`px-4 py-2 rounded-full ${
              tab == el.value
                ? "bg-linear-to-l from-[#00d6b234] to-[#0025924d]"
                : ""
            }`}
          >
            <div
              className={`transition-all ${
                tab == el.value
                  ? "bg-linear-to-l from-[#00d6b2] to-[#002592] bg-clip-text text-transparent"
                  : ""
              }`}
            >
              {t(`index.${el.title}`)}
            </div>
          </div>
        ))}
      </div>
      <div className="overflow-x-hidden py-8">
        <CustomizedCarousel
          items={carouselItems}
          // Using basis-1/4 for 4 items per view, which is standard for offers
          itemBasisClass="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 ps-4"
          className="max-w-none rtl:flex-row-reverse"
        />
      </div>
      <div className="flex justify-center items-center">
        <Link
          href={"/offers"}
          className="flex justify-center items-center gap-4 border rounded-full py-2 px-4"
        >
          <span>{t("index.see_all")}</span>
          <ArrowLeft className="size-4" />
        </Link>
      </div>
    </div>
  );
}
