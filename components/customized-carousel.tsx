"use client"; // Ensure the client directive is at the very top

import * as React from "react";
// import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel, // This is now correctly exported from the other file
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

// Define a type for your carousel item data
type CarouselItemData = {
  id: string | number;
  content: React.ReactNode;
};

// Define props for the reusable component
interface CustomizedCarouselProps {
  items: CarouselItemData[];
  itemBasisClass?: string;
  className?: string;
  isFade?: boolean;
}

// Custom hook to handle opacity logic for navigation
const useFadeEffect = () => {
  const { api } = useCarousel();
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  React.useEffect(() => {
    if (!api) return;

    const updateScrollState = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    updateScrollState();
    api.on("select", updateScrollState);
    api.on("reInit", updateScrollState);

    return () => {
      api.off("select", updateScrollState);
      api.off("reInit", updateScrollState);
    };
  }, [api]);

  return { canScrollPrev, canScrollNext };
};

export function CustomizedCarousel({
  items,
  itemBasisClass = "basis-full sm:basis-1/2 lg:basis-1/5",
  className,
}: CustomizedCarouselProps) {
  return (
    <Carousel
      opts={{ align: "start" }}
      dir="ltr"
      className={cn("w-full relative", className)}
    >
      <FadeEffectWrapper items={items} itemBasisClass={itemBasisClass} />
    </Carousel>
  );
}

// Separate component to utilize useCarousel hook (must be inside Carousel)
const FadeEffectWrapper: React.FC<
  Omit<CustomizedCarouselProps, "className">
> = ({ items, itemBasisClass, isFade }) => {
  const { canScrollPrev, canScrollNext } = useFadeEffect();

  return (
    // 💡 FIX: Using a <div> instead of <React.Fragment> to ensure a single root DOM node for the content.
    <div className="relative sm:ps-10 ps-4 pe-4">
      <CarouselContent className="sm:me-10 me-4">
        {items.map((item) => (
          <CarouselItem key={item.id} className={cn( itemBasisClass)}>
            <div className="p-1">
              {item.content}
              {/* <Card>
                <CardContent className="flex aspect-square items-center justify-center ">
                </CardContent>
              </Card> */}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* --- FADE OVERLAYS (Visual Effect) --- */}
      {/* LEFT Fade Effect */}
      {isFade && (
        <>
          <div
            className={cn(
              "absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-linear-to-r from-background to-transparent z-10 pointer-events-none transition-opacity duration-300",
              canScrollPrev ? "opacity-100" : "opacity-0"
            )}
          />

          {/* RIGHT Fade Effect */}
          <div
            className={cn(
              "absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-linear-to-l from-background to-transparent z-10 pointer-events-none transition-opacity duration-300",
              canScrollNext ? "opacity-100" : "opacity-0"
            )}
          />
        </>
      )}

      {/* --- NAVIGATION BUTTONS (Functional) --- */}
      {/* <CarouselPrevious
        className={cn(
          "z-20",
          !canScrollPrev && "opacity-0 pointer-events-none"
        )}
      />
      <CarouselNext
        className={cn(
          "z-20",
          !canScrollNext && "opacity-0 pointer-events-none"
        )}
      /> */}
    </div>
  );
};
