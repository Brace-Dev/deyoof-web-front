"use client";
import React, { useState, useCallback, useRef, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import {
  AccommodationType,
  FilterSectionProps,
  Preference,
  PriceSliderProps,
} from "./types/types";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";

const cn = (...classes: (string | undefined | null | false)[]): string =>
  classes.filter(Boolean).join(" ");

const STAR_RATINGS = [
  { id: "5star", label: "5 نجوم", value: 5 },
  { id: "4star", label: "4 نجوم", value: 4 },
  { id: "3star", label: "3 نجوم", value: 3 },
  { id: "2star", label: "نجمتان", value: 2 },
  { id: "1star", label: "نجمة واحدة", value: 1 },
] as const;

const AMENITIES = [
  "مطعم",
  "دراج",
  "حمام سباحة",
  "مصاعد",
  "استقبال 24 ساعة",
  "مركز اللياقة البدنية",
  "نقل المطار",
  "مرافق الاجتماعات",
] as const;

const PREFERENCES: Preference[] = [
  { id: "all", label: "الكل" },
  { id: "pay_on_checkin", label: "الدفع عند تسجيل الوصول" },
  { id: "family_friendly", label: "مناسب للعائلات" },
  { id: "villas", label: "الفيلات" },
  { id: "promotion", label: "عرض ترويجي" },
  { id: "tourist_apartment", label: "شقة سياحية", value: "tourist_apartment" },
  { id: "best_choices", label: "أفضل الاختيارات" },
  { id: "extra_meal", label: "مائدة إضافية" },
  { id: "resorts_pref", label: "المنتجعات" },
];

const ACCOMMODATION_TYPES: AccommodationType[] = [
  { id: "suites", label: "أجنحة", value: "suites" },
  { id: "resorts", label: "منتجعات", value: "resorts" },
  { id: "small_hotel", label: "فندق صغير", value: "small_hotel" },
  { id: "tourist_apt", label: "شقة سياحية", value: "tourist_apt" },
  { id: "villa_type", label: "فيلا", value: "villa_type" },
  { id: "guest_house", label: "بيوت الضيافة", value: "guest_house" },
];

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      <div
        className="flex justify-between items-center py-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 className="font-semibold text-lg text-gray-800 dark:text-gray-100">
          {title}
        </h4>
        <ChevronUp
          className={cn(
            "h-5 w-5 transition-transform",
            !isOpen && "rotate-180"
          )}
        />
      </div>
      {isOpen && (
        <div className="pb-4 pt-1 transition-all duration-300 ease-in-out overflow-hidden">
          {children}
        </div>
      )}
    </div>
  );
}

function PriceSlider({ priceRange, setPriceRange }: PriceSliderProps) {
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
    <div className="space-y-6">
      <div
        className="flex justify-between text-sm font-mono text-gray-700 dark:text-gray-300"
        dir="ltr"
      >
        <span className="text-sm font-semibold text-gray-700">
          {maxPrice.toLocaleString()} {currency}
        </span>
        <span className="text-sm font-semibold text-gray-700">
          {minPrice.toLocaleString()} {currency}
        </span>
      </div>

      <div ref={sliderRef} className="relative h-2 w-full mt-4" dir="ltr">
        <div className="absolute h-2 w-full rounded-full bg-gray-200" />

        <div
          className="absolute h-2 rounded-full bg-[#00C6A7]"
          style={{
            right: `${progressRight}%`,
            left: `${progressLeft}%`,
          }}
        />

        <div
          className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-[#00C6A7] bg-white shadow-md cursor-grab active:cursor-grabbing"
          style={{ right: `calc(${progressRight}% - 10px)` }}
          title={`Minimum Price: ${minPrice}`}
          {...minThumbProps}
        />

        <div
          className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-[#00C6A7] bg-white shadow-md cursor-grab active:cursor-grabbing"
          style={{ left: `calc(${progressLeft}% - 10px)` }}
          title={`Maximum Price: ${maxPrice}`}
          {...maxThumbProps}
        />
      </div>
    </div>
  );
}

// --- MAIN FILTER COMPONENT ---

export default function HotelFilterSidebar() {
  const [priceRange, setPriceRange] = useState<[number, number]>([
    15581, 70000,
  ]);
  const [selectedStars, setSelectedStars] = useState<number[]>([5, 4]);
  const [freeCancellation, setFreeCancellation] = useState<boolean>(true);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([
    "مطعم",
    "حمام سباحة",
  ]);
  const [selectedPreference, setSelectedPreference] = useState<string>("all");
  const [selectedAccommodationTypes, setSelectedAccommodationTypes] = useState<
    string[]
  >([]);

  // Create wrapper functions for Checkbox components
  const handleFreeCancellationChange = useCallback(
    (checked: boolean | "indeterminate") => {
      if (typeof checked === "boolean") {
        setFreeCancellation(checked);
      }
    },
    []
  );

  const handleStarToggle = useCallback(
    (star: number, checked: boolean | "indeterminate") => {
      if (typeof checked === "boolean") {
        setSelectedStars((prev) =>
          checked ? [...prev, star] : prev.filter((s) => s !== star)
        );
      }
    },
    []
  );

  const handleAccommodationTypeToggle = useCallback(
    (type: string, checked: boolean | "indeterminate") => {
      if (typeof checked === "boolean") {
        setSelectedAccommodationTypes((prev) =>
          checked ? [...prev, type] : prev.filter((t) => t !== type)
        );
      }
    },
    []
  );

  const handleClear = useCallback(() => {
    setPriceRange([15581, 70000]);
    setSelectedStars([]);
    setFreeCancellation(false);
    setSelectedAmenities([]);
    setSelectedPreference("all");
    setSelectedAccommodationTypes([]);
    console.log("Filters Cleared!");
  }, []);

  const handleAmenityToggle = useCallback((amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity]
    );
  }, []);

  return (
    <div
      dir="rtl"
      className="max-w-md mx-auto p-4 md:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-2xl space-y-4 font-[Inter]"
    >
      <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
        <p className="text-sm text-gray-500 dark:text-gray-400 text-end py-1">
          60 من 450 لنتيجة
        </p>
        <Button
          variant="ghost"
          onClick={handleClear}
          className="text-primary p-0 hover:bg-transparent hover:text-primary h-auto"
        >
          مسح
        </Button>
      </div>

      <FilterSection title="السعر (د.ع)">
        <PriceSlider priceRange={priceRange} setPriceRange={setPriceRange} />
      </FilterSection>

      {/* Star Rating Section */}
      <FilterSection title="تصنيف النجوم">
        <div className="grid gap-3">
          {STAR_RATINGS.map((star) => (
            <div key={star.id} className="flex items-center gap-2">
              <Checkbox
                id={star.id}
                checked={selectedStars.includes(star.value)}
                onCheckedChange={(checked) =>
                  handleStarToggle(star.value, checked)
                }
              />
              <Label htmlFor={star.id} className="cursor-pointer">
                {star.label}
              </Label>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Policy Section */}
      <FilterSection title="سياسة">
        <div className="flex items-center gap-2">
          <Checkbox
            id="free-cancellation"
            checked={freeCancellation}
            onCheckedChange={handleFreeCancellationChange}
          />
          <Label htmlFor="free-cancellation" className="cursor-pointer">
            إلغاء مجاني
          </Label>
        </div>
      </FilterSection>

      {/* Amenities Section */}
      <FilterSection title="المرافق">
        <div className="flex flex-wrap gap-2">
          {AMENITIES.map((amenity) => (
            <Button
              key={amenity}
              onClick={() => handleAmenityToggle(amenity)}
              variant={
                selectedAmenities.includes(amenity) ? "tagSelected" : "tag"
              }
            >
              {amenity}
            </Button>
          ))}
        </div>
      </FilterSection>

      {/* Accommodation Preferences Section */}
      <FilterSection title="تفضيلات الإقامة">
        <RadioGroup
          value={selectedPreference}
          onValueChange={setSelectedPreference}
          className="grid gap-3"
        >
          {PREFERENCES.map((pref) => (
            <div key={pref.id} className="flex items-center gap-2">
              <RadioGroupItem id={pref.id} value={pref.id} />
              <Label htmlFor={pref.id} className="cursor-pointer">
                {pref.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </FilterSection>

      {/* Accommodation Types Section */}
      <FilterSection title="أنواع الإقامة">
        <div className="grid grid-cols-2 gap-3">
          {ACCOMMODATION_TYPES.map((type) => (
            <div key={type.id} className="flex items-center gap-2">
              <Checkbox
                id={type.id}
                checked={selectedAccommodationTypes.includes(type.value)}
                onCheckedChange={(checked) =>
                  handleAccommodationTypeToggle(type.value, checked)
                }
              />
              <Label htmlFor={type.id} className="cursor-pointer">
                {type.label}
              </Label>
            </div>
          ))}
        </div>
      </FilterSection>
    </div>
  );
}
