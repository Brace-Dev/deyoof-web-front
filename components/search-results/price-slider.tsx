import React, { useCallback, useEffect, useRef } from "react";
import { PriceSliderProps } from "../types/types";

export default function PriceSlider({
  priceRange,
  setPriceRange,
}: PriceSliderProps) {
  const rangeMin = 10000;
  const rangeMax = 100000;
  const totalRange = rangeMax - rangeMin;
  const [minPrice, maxPrice] = priceRange;

  const sliderRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<"min" | "max" | null>(null);

  const minPercent = ((minPrice - rangeMin) / totalRange) * 100;
  const maxPercent = ((maxPrice - rangeMin) / totalRange) * 100;

  const progressRight = minPercent;
  const progressLeft = 100 - maxPercent;

  const getPriceFromClientX = useCallback(
    (clientX: number): number => {
      if (!sliderRef.current) return rangeMin;

      const rect = sliderRef.current.getBoundingClientRect();
      const rtlDistance = rect.right - clientX;
      const clampedDistance = Math.max(0, Math.min(rect.width, rtlDistance));
      const percentFromRight = clampedDistance / rect.width;
      const rawPrice = rangeMin + percentFromRight * totalRange;
      const roundedPrice = Math.round(rawPrice / 100) * 100;

      return roundedPrice;
    },
    [rangeMin, totalRange]
  );

  const handleDrag = useCallback(
    (event: MouseEvent | TouchEvent) => {
      if (!draggingRef.current) return;

      const clientX =
        "touches" in event ? event.touches[0].clientX : event.clientX;
      const newPrice = getPriceFromClientX(clientX);

      if (draggingRef.current === "min") {
        const newMin = Math.max(rangeMin, Math.min(newPrice, maxPrice));
        setPriceRange([newMin, maxPrice]);
      } else if (draggingRef.current === "max") {
        const newMax = Math.max(minPrice, Math.min(newPrice, rangeMax));
        setPriceRange([minPrice, newMax]);
      }
    },
    [maxPrice, minPrice, rangeMin, rangeMax, setPriceRange, getPriceFromClientX]
  );

  const handleDragEnd = useCallback(() => {
    draggingRef.current = null;
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", handleDrag);
    document.addEventListener("mouseup", handleDragEnd);
    document.addEventListener("touchmove", handleDrag);
    document.addEventListener("touchend", handleDragEnd);

    return () => {
      document.removeEventListener("mousemove", handleDrag);
      document.removeEventListener("mouseup", handleDragEnd);
      document.removeEventListener("touchmove", handleDrag);
      document.removeEventListener("touchend", handleDragEnd);
    };
  }, [handleDrag, handleDragEnd]);

  const handleDragStart = (
    thumb: "min" | "max",
    event: React.MouseEvent | React.TouchEvent
  ) => {
    event.preventDefault();
    draggingRef.current = thumb;
  };

  const minThumbProps = {
    onMouseDown: (e: React.MouseEvent) => handleDragStart("min", e),
    onTouchStart: (e: React.TouchEvent) => handleDragStart("min", e),
  };

  const maxThumbProps = {
    onMouseDown: (e: React.MouseEvent) => handleDragStart("max", e),
    onTouchStart: (e: React.TouchEvent) => handleDragStart("max", e),
  };

  const currency = "د.ع";

  return (
    <div className="space-y-6 px-4">
      <div ref={sliderRef} className="relative h-2 w-full mt-4">
        <div className="absolute h-2 w-full rounded-full bg-gray-200" />

        <div
          className="absolute h-2 rounded-full bg-primary"
          style={{
            right: `${progressRight}%`,
            left: `${progressLeft}%`,
          }}
        />

        <div
          className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-blue-700 bg-blue-700 shadow-md cursor-grab active:cursor-grabbing"
          style={{ right: `calc(${progressRight}% - 10px)` }}
          title={`Minimum Price: ${minPrice}`}
          {...minThumbProps}
        />

        <div
          className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-blue-700 bg-blue-700 shadow-md cursor-grab active:cursor-grabbing"
          style={{ left: `calc(${progressLeft}% - 10px)` }}
          title={`Maximum Price: ${maxPrice}`}
          {...maxThumbProps}
        />
      </div>
      <div className="flex justify-between text-sm font-mono text-gray-700 dark:text-gray-300">
        <span className="text-sm font-semibold text-gray-700">
          {minPrice.toLocaleString()} {currency}
        </span>
        <span className="text-sm font-semibold text-gray-700">
          {maxPrice.toLocaleString()} {currency}
        </span>
      </div>
    </div>
  );
}
