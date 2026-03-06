"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { CustomizedCarousel } from "../customized-carousel";
import Image from "next/image";
import {
  ArrowLeft,
  // Heart,
  Star,
} from "lucide-react";
import { Link } from "@/navigation";
import { useExclusiveOffers } from "@/hooks";
import { Skeleton } from "@/components/ui/skeleton";
import type { Hotel } from "@/types/hotel";

// Tab to hotel_type mapping
const TAB_TO_HOTEL_TYPE: Record<string, string | undefined> = {
  best_offers: undefined, // No filter, show all
  hotels: "hotel",
  resorts: "resort",
  tourist_apartments: "hostel",
};

interface OfferCardProps {
  id: number;
  imgSrc: string;
  title: string;
  desc: string;
  rate: number;
  location: string;
  price: number;
  currency: string;
}

// Map Hotel API response to OfferCardProps
function mapHotelToOfferCard(hotel: Hotel): OfferCardProps {
  return {
    id: hotel.id,
    imgSrc: hotel.image_url || hotel.cover_image_url || hotel.images?.[0]?.url,
    title: hotel.name,
    desc: hotel.description || "",
    rate: hotel.rating ? parseInt(hotel.rating as string, 10) || 0 : 0,
    location: hotel.city
      ? `${hotel.address}, ${hotel.city}`
      : hotel.address || "",
    price: hotel.base_price,
    currency: hotel.currency || "IQD",
  };
}

const OfferCard: React.FC<OfferCardProps & { perNightText: string }> = ({
  id,
  imgSrc,
  title,
  rate,
  desc,
  location,
  price,
  currency,
  perNightText,
}) => (
  <Link
    href={`/hotel/${id}`}
    className="group relative overflow-hidden rounded-xl h-full w-full block"
  >
    {/* Image Container */}
    <div className="relative overflow-hidden">
      <div className="relative w-full md:aspect-4/3 aspect-square h-36 sm:h-auto overflow-hidden">
        {/* <Heart className="absolute top-4 start-4 z-50 text-white fill-black/20" /> */}
        {imgSrc ? (
          <Image
            src={imgSrc}
            alt={title}
            fill
            loading="lazy"
            sizes="(max-width: 500px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110 rounded-lg"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 rounded-lg" />
        )}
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
          <p className="line-clamp-2 min-h-10">{desc}</p>
          <p className="underline">{location}</p>
          <p>
            <span>{perNightText}: </span>
            {price.toLocaleString()} {currency}
          </p>
        </div>
      </div>
    </div>
  </Link>
);

const OfferCardSkeleton: React.FC = () => (
  <div className="relative overflow-hidden rounded-xl h-full w-full">
    <div className="relative overflow-hidden">
      <Skeleton className="w-full aspect-4/3 rounded-lg" />
      <div className="py-4 space-y-2">
        <div className="flex justify-between gap-4 items-center">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-5 w-12" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  </div>
);

export default function ExclusiveOffers() {
  const t = useTranslations();
  const [tab, setTab] = React.useState("best_offers");

  const hotelType = TAB_TO_HOTEL_TYPE[tab];
  const { hotels, isLoading, error } = useExclusiveOffers(hotelType);

  const perNightText = t("index.per_night");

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

  // Map hotels to carousel items
  const carouselItems = hotels.map((hotel) => {
    const cardProps = mapHotelToOfferCard(hotel);
    return {
      id: hotel.id,
      content: <OfferCard {...cardProps} perNightText={perNightText} />,
    };
  });

  // Create skeleton items for loading state
  const skeletonItems = Array.from({ length: 4 }, (_, i) => ({
    id: `skeleton-${i}`,
    content: <OfferCardSkeleton />,
  }));

  // Build "See All" link with hotel_type query param if applicable
  const seeAllHref = hotelType ? `/search?hotel_type=${hotelType}` : "/search";

  return (
    <div className="md:py-10 sm:py-6 py-4">
      <h2 className="text-3xl font-bold text-gray-600 text-center pb-8">
        {t("index.exclusive_offers", { defaultMessage: "Exclusive Offers" })}
      </h2>
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {tabs.map((el) => (
          <div
            key={el.value}
            onClick={() => setTab(el.value)}
            className={`px-4 py-2 rounded-full cursor-pointer ${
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
        {isLoading ? (
          <CustomizedCarousel
            items={skeletonItems}
            itemBasisClass="sm:basis-1/2 md:basis-1/4 lg:basis-1/5 ps-4"
            className="max-w-none rtl:flex-row-reverse"
          />
        ) : error ? (
          <div className="flex justify-center items-center py-12">
            <p className="text-red-500">{error}</p>
          </div>
        ) : hotels.length === 0 ? (
          <div className="flex justify-center items-center py-12">
            <p className="text-gray-500">{t("index.no_hotels_found")}</p>
          </div>
        ) : (
          <CustomizedCarousel
            items={carouselItems}
            itemBasisClass="sm:basis-1/2 md:basis-1/3 lg:basis-1/5 ps-4"
            className="max-w-none rtl:flex-row-reverse"
          />
        )}
      </div>
      <div className="flex justify-center items-center">
        <Link
          href={seeAllHref}
          className="flex justify-center items-center gap-4 border rounded-full py-2 px-4"
        >
          <span>{t("index.see_all")}</span>
          <ArrowLeft className="size-4 rotate-180 rtl:rotate-0" />
        </Link>
      </div>
    </div>
  );
}
