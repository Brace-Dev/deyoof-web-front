"use client";
import React, { useState, useCallback } from "react";
import { ChevronUp } from "lucide-react";
import {
  AccommodationType,
  FilterSectionProps,
  Preference,
} from "./types/types";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import PriceSlider from "./price-slider";
import { useTranslations } from "next-intl";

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
          className={`
            h-5 w-5 transition-transform duration-300
            ${!isOpen && "rotate-180"}
          `}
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

  const t = useTranslations();

  return (
    <div className="max-w-md mx-auto p-4 md:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-2xl space-y-4 font-[Inter]">
      <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
        <p className="text-sm text-gray-500 dark:text-gray-400 text-end py-1">
          60 {t("index.from")}
          450 {t("index.result")}
        </p>
        <Button
          variant="ghost"
          onClick={handleClear}
          className="text-primary p-0 hover:bg-transparent hover:text-primary h-auto"
        >
          {t("index.clear")}
        </Button>
      </div>

      <FilterSection title={t("index.price")}>
        <PriceSlider priceRange={priceRange} setPriceRange={setPriceRange} />
      </FilterSection>

      {/* Star Rating Section */}
      <FilterSection title={t("index.rating_stars")}>
        <div className="grid gap-3">
          {STAR_RATINGS.map((star) => (
            <div key={star.id} className="flex items-center gap-2">
              <Checkbox
                id={star.id}
                checked={selectedStars.includes(star.value)}
                onCheckedChange={(checked) =>
                  handleStarToggle(star.value, checked)
                }
                className="rounded-xs! aspect-square w-4 h-4"
              />
              <Label htmlFor={star.id} className="cursor-pointer">
                {star.label}
              </Label>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Policy Section */}
      <FilterSection title={t("index.policy")}>
        <div className="flex items-center gap-2">
          <Checkbox
            id="free-cancellation"
            checked={freeCancellation}
            onCheckedChange={handleFreeCancellationChange}
            className="rounded-xs! aspect-square w-4 h-4"
          />
          <Label htmlFor="free-cancellation" className="cursor-pointer">
            {t("index.free_cancellation")}
          </Label>
        </div>
      </FilterSection>

      {/* Amenities Section */}
      <FilterSection title={t("index.facilities")}>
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
      <FilterSection title={t("index.accommodation_preferences")}>
        <RadioGroup
          value={selectedPreference}
          onValueChange={setSelectedPreference}
          className="grid gap-3"
        >
          {PREFERENCES.map((pref) => (
            <div
              key={pref.id}
              className="flex items-center gap-2 rtl:flex-row-reverse"
            >
              <RadioGroupItem id={pref.id} value={pref.id} />
              <Label htmlFor={pref.id} className="cursor-pointer">
                {pref.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </FilterSection>

      {/* Accommodation Types Section */}
      <FilterSection title={t("index.types_of_accommodation")}>
        <div className="grid gap-3">
          {ACCOMMODATION_TYPES.map((type) => (
            <div key={type.id} className="flex items-center gap-2">
              <Checkbox
                id={type.id}
                checked={selectedAccommodationTypes.includes(type.value)}
                onCheckedChange={(checked) =>
                  handleAccommodationTypeToggle(type.value, checked)
                }
                className="rounded-xs! aspect-square w-4 h-4"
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
