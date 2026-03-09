"use client";

import { useTranslations } from "next-intl";
import { CustomizedCarousel } from "../customized-carousel";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
import { useDestinations } from "@/hooks";
import { Skeleton } from "../ui/skeleton";
import Link from "next/link";

interface DestinationCardProps {
  imgSrc: string;
  id: number;
  title: string;
  total_hotels?: number;
}

function DestinationCard({
  imgSrc,
  id,
  title,
  total_hotels,
}: DestinationCardProps) {
  const t = useTranslations();
  return (
    <div className="group relative overflow-hidden rounded-xl shadow-lg bg-white h-full w-full transform transition duration-300 hover:scale-[1.02]">
      {/* Image */}
      <Link
        href={`/search?destination_id=${id.toString()}`}
        className="block  relative w-full min-h-80 max-h-80 overflow-hidden"
      >
        <Image
          src={imgSrc}
          alt={title}
          fill
          unoptimized
          loading="lazy"
          sizes="(max-width: 640px) 100vw, 50vw"
          className="absolute top-0 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Content Overlay */}
        <div className="p-4 relative z-50 flex flex-col justify-end mt-auto">
          {/* Title */}
          <div className="flex rtl:flex-row-reverse justify-between gap-4 items-center h-full bg-red-900">
            <div className="">
              <h3 className="text-sm font-bold text-white flex items-center">
                {title}
              </h3>
              <p className="text-sm  text-white flex items-center">
                {total_hotels ? `${total_hotels} ${t("index.hotels")}` : ""}
              </p>
            </div>
            <Button
              variant={"ghost"}
              className="relative h-auto py-1 border px-4! text-white w-auto rounded-full hover:bg-transparent hover:text-white"
            >
              <div className="w-full h-full rounded-full backdrop-blur-xs absolute"></div>
              <ArrowLeft className="size-4 relative z-50 rotate-180 rtl:rotate-0" />
            </Button>
          </div>
        </div>
      </Link>
    </div>
  );
}

function DestinationCardSkeleton() {
  return (
    <div className="rounded-xl shadow-lg bg-white h-full w-full overflow-hidden">
      <div className="relative w-full  min-h-80">
        <Skeleton className="absolute inset-0 rounded-none" />
      </div>
    </div>
  );
}

export default function FamousDestinations() {
  const t = useTranslations();
  const { destinations, isLoading } = useDestinations();

  const carouselItems = destinations.map((destination) => ({
    id: destination.id,
    content: (
      <DestinationCard
        id={destination.id}
        imgSrc={destination.image}
        title={destination.name}
        total_hotels={destination.total_hotels}
      />
    ),
  }));

  const skeletonItems = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    content: <DestinationCardSkeleton />,
  }));

  return (
    <div className="md:py-10 sm:py-6 py-4 px-2">
      <h2 className="md:text-3xl sm:text-xl text-lg font-bold text-gray-600 text-center">
        {t("index.famous_destination")}
      </h2>
      <div className="overflow-x-hidden sm:py-8 py-6">
        <CustomizedCarousel
          isFade={false}
          items={isLoading ? skeletonItems : carouselItems}
          itemBasisClass="basis-1/2 sm:basis-1/3 md:basis-1/5 lg:basis-1/6"
          className="max-w-none rtl:flex-row-reverse"
        />
      </div>
    </div>
  );
}
