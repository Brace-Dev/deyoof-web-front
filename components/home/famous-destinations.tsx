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
}

function DestinationCard({ imgSrc, id, title }: DestinationCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl shadow-lg bg-white h-full w-full transform transition duration-300 hover:scale-[1.02]">
      {/* Image */}
      <Link
        href={`/search?destination_id=${id.toString()}`}
        className="block relative w-full aspect-4/3 min-h-96 max-h-96 overflow-hidden"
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
        <div className="p-4 relative z-50 h-full flex flex-col justify-end">
          {/* Title */}
          <div className="flex rtl:flex-row-reverse justify-between gap-4 items-center">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center mb-2">
                {title}
              </h3>
            </div>
            <Button
              variant={"ghost"}
              className="relative border px-6! text-white w-auto rounded-full hover:bg-transparent hover:text-white"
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
      <div className="relative w-full aspect-4/3 min-h-96">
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
      />
    ),
  }));

  const skeletonItems = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    content: <DestinationCardSkeleton />,
  }));

  return (
    <div className="md:py-10 sm:py-6 py-4">
      <h2 className="text-4xl font-bold text-gray-600 text-center">
        {t("index.famous_destination")}
      </h2>
      <div className="overflow-x-hidden py-8">
        <CustomizedCarousel
          isFade={false}
          items={isLoading ? skeletonItems : carouselItems}
          itemBasisClass="sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
          className="max-w-none rtl:flex-row-reverse"
        />
      </div>
    </div>
  );
}
