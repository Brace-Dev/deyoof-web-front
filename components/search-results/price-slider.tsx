import React, { useCallback, useEffect, useRef } from "react";
import { PriceSliderProps } from "./types/types";
import { useLocale } from "next-intl";

export default function PriceSlider({
  priceRange,
  setPriceRange,
}: PriceSliderProps) {
  const rangeMin = 10000;
  const rangeMax = 10000000;
  const totalRange = rangeMax - rangeMin;
  const [minPrice, maxPrice] = priceRange;

  const sliderRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<"min" | "max" | null>(null);

  const locale = useLocale();
  const isRTL = locale === "ar";

  const minPercent = ((minPrice - rangeMin) / totalRange) * 100;
  const maxPercent = ((maxPrice - rangeMin) / totalRange) * 100;

  const getPriceFromClientX = useCallback(
    (clientX: number): number => {
      if (!sliderRef.current) return rangeMin;

      const rect = sliderRef.current.getBoundingClientRect();
      let percent = (clientX - rect.left) / rect.width;

      // If RTL, the start (0%) is at the right side.
      // We flip the percentage calculation:
      if (isRTL) {
        percent = 1 - percent;
      }

      const clampedPercent = Math.max(0, Math.min(1, percent));
      const rawPrice = rangeMin + clampedPercent * totalRange;
      return Math.round(rawPrice / 100) * 100;
    },
    [rangeMin, totalRange, isRTL],
  );

  const handleDrag = useCallback(
    (event: MouseEvent | TouchEvent) => {
      if (!draggingRef.current) return;

      const clientX =
        "touches" in event
          ? event.touches[0].clientX
          : (event as MouseEvent).clientX;
      const newPrice = getPriceFromClientX(clientX);

      if (draggingRef.current === "min") {
        // Ensure min doesn't cross max
        const newMin = Math.min(newPrice, maxPrice - 100);
        setPriceRange([Math.max(rangeMin, newMin), maxPrice]);
      } else if (draggingRef.current === "max") {
        // Ensure max doesn't cross min
        const newMax = Math.max(newPrice, minPrice + 100);
        setPriceRange([minPrice, Math.min(rangeMax, newMax)]);
      }
    },
    [
      maxPrice,
      minPrice,
      rangeMin,
      rangeMax,
      setPriceRange,
      getPriceFromClientX,
    ],
  );

  const handleDragEnd = useCallback(() => {
    draggingRef.current = null;
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleDrag);
    window.addEventListener("mouseup", handleDragEnd);
    window.addEventListener("touchmove", handleDrag);
    window.addEventListener("touchend", handleDragEnd);
    return () => {
      window.removeEventListener("mousemove", handleDrag);
      window.removeEventListener("mouseup", handleDragEnd);
      window.removeEventListener("touchmove", handleDrag);
      window.removeEventListener("touchend", handleDragEnd);
    };
  }, [handleDrag, handleDragEnd]);

  const handleDragStart = (thumb: "min" | "max") => {
    // Prevent text selection while dragging
    draggingRef.current = thumb;
  };

  const currency = isRTL ? "د.ع" : "IQD";

  return (
    <div className="space-y-6 px-4" dir={isRTL ? "rtl" : "ltr"}>
      <div ref={sliderRef} className="relative h-2 w-full mt-8 touch-none">
        {/* Track Background */}
        <div className="absolute h-2 w-full rounded-full bg-gray-200" />

        {/* Active Range Highlight */}
        <div
          className="absolute h-2 rounded-full bg-primary"
          style={{
            [isRTL ? "right" : "left"]: `${minPercent}%`,
            [isRTL ? "left" : "right"]: `${100 - maxPercent}%`,
          }}
        />

        {/* Min Thumb */}
        <div
          className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-blue-700 shadow-lg cursor-pointer z-10"
          style={{
            [isRTL ? "right" : "left"]: `calc(${minPercent}% - 12px)`,
          }}
          onMouseDown={() => handleDragStart("min")}
          onTouchStart={() => handleDragStart("min")}
        />

        {/* Max Thumb */}
        <div
          className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-blue-700 shadow-lg cursor-pointer z-10"
          style={{
            [isRTL ? "right" : "left"]: `calc(${maxPercent}% - 12px)`,
          }}
          onMouseDown={() => handleDragStart("max")}
          onTouchStart={() => handleDragStart("max")}
        />
      </div>

      {/* Labels */}
      <div className="flex justify-between text-sm font-semibold text-gray-700">
        <span>
          {minPrice.toLocaleString()} {currency}
        </span>
        <span>
          {maxPrice.toLocaleString()} {currency}
        </span>
      </div>
    </div>
  );
}
