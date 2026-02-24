"use client";

import React, { useState, useEffect, useCallback, useRef } from "react"; // Added useRef
import Image from "next/image";
import type { MarketingContent } from "@/types/marketing";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { CarouselDots } from "../ui/carousel-dots";
import { EmblaCarouselType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay"; // 1. Import Autoplay

export default function Banner({ items }: { items: MarketingContent[] }) {
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  // 2. Initialize the Autoplay plugin
  // stopOnInteraction: false allows autoplay to resume after a user clicks a dot
  const plugin = useRef(Autoplay({ delay: 4000, stopOnInteraction: false }));

  const onDotClick = useCallback(
    (index: number) => embla?.scrollTo(index),
    [embla],
  );

  useEffect(() => {
    if (!embla) return;
    const updateSlides = () => {
      setSelectedIndex(embla.selectedScrollSnap());
      setScrollSnaps(embla.scrollSnapList());
    };
    embla.on("select", updateSlides);
    updateSlides();
    return () => {
      embla.off("select", updateSlides);
    };
  }, [embla]);

  if (!items || items.length === 0) return null;

  return (
    <div className="container md:py-10 sm:py-6 py-4 mx-auto sm:px-0 px-4">
      <Carousel
        dir="ltr"
        setApi={(api) => setEmbla(api ?? null)}
        // 3. Pass the plugin here
        plugins={[plugin.current]}
        className="relative w-full overflow-hidden rounded-xl h-32 md:h-64 lg:h-75 "
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {items.map((banner, idx) => (
            <CarouselItem
              key={idx}
              className="basis-full w-full h-32 md:h-64 lg:h-75"
            >
              <div className="relative aspect-video w-full h-32 md:h-64 lg:h-75 overflow-hidden rounded-xl">
                <Image
                  src={banner.image_url}
                  alt={
                    typeof banner.name === "string"
                      ? banner.name
                      : `Banner ${idx}`
                  }
                  fill
                  priority={idx === 0}
                  className="object-cover h-full"
                  sizes="100vw"
                  unoptimized
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Dots Navigation */}
        {items.length > 1 && (
          <div className="absolute bottom-0 start-1/2 -translate-x-1/2">
            <CarouselDots
              scrollSnaps={scrollSnaps}
              selectedIndex={selectedIndex}
              onDotClick={onDotClick}
            />
          </div>
        )}
      </Carousel>
    </div>
  );
}
