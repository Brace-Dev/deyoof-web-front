"use client";
import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { ChevronUp, Loader2 } from "lucide-react";
import { AccommodationType, FilterSectionProps } from "./types/types";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import PriceSlider from "./price-slider";
import { useTranslations } from "next-intl";
import { useFacilities } from "@/hooks";
import type { HotelsFilterState } from "@/types/hotel";
import type { Pagination } from "@/types/global";

function useStarRatings() {
  const t = useTranslations();
  return useMemo(
    () =>
      [
        { id: "5star", label: t("index.star_5"), value: 5 },
        { id: "4star", label: t("index.star_4"), value: 4 },
        { id: "3star", label: t("index.star_3"), value: 3 },
        { id: "2star", label: t("index.star_2"), value: 2 },
        { id: "1star", label: t("index.star_1"), value: 1 },
      ] as const,
    [t],
  );
}

function useAccommodationTypes() {
  const t = useTranslations();
  return useMemo(
    (): AccommodationType[] => [
      { id: "hotel", label: t("index.hotel"), value: "hotel" },
      { id: "resort", label: t("index.resorts"), value: "resort" },
      { id: "hostel", label: t("index.hostels"), value: "hostel" },
    ],
    [t],
  );
}

interface HotelFilterSidebarProps {
  onFilterChange?: (filters: Partial<HotelsFilterState>) => void;
  onClear?: () => void;
  pagination?: Pagination | null;
  isLoading?: boolean;
  initialFilters?: Partial<HotelsFilterState>;
}

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: FilterSectionProps) {
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      <div
        className="flex justify-between items-center py-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 className="font-semibold font-sans text-lg text-gray-800 dark:text-gray-100">
          {t(`index.${title}`)}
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

export default function HotelFilterSidebar({
  onFilterChange,
  pagination,
  isLoading,
  initialFilters,
}: HotelFilterSidebarProps) {
  const t = useTranslations();
  const { facilities, isLoading: facilitiesLoading } = useFacilities();
  const STAR_RATINGS = useStarRatings();
  const ACCOMMODATION_TYPES = useAccommodationTypes();

  // Initialize state from URL params (initialFilters)
  const [priceRange, setPriceRange] = useState<[number, number]>(() => [
    initialFilters?.min_price ?? 0,
    initialFilters?.max_price ?? 10000000,
  ]);
  const [selectedStars, setSelectedStars] = useState<number[]>(() =>
    initialFilters?.rating
      ? initialFilters.rating.split(",").map((r) => parseInt(r, 10))
      : [],
  );
  const [freeCancellation, setFreeCancellation] = useState<boolean>(
    () => initialFilters?.refund_policy ?? false,
  );
  const [familyAllowed, setFamilyAllowed] = useState<boolean>(
    () => initialFilters?.family_allowed ?? false,
  );
  const [petsAllowed, setPetsAllowed] = useState<boolean>(
    () => initialFilters?.pets_allowed ?? false,
  );
  const [payOnArrival, setPayOnArrival] = useState<boolean>(
    () => initialFilters?.pay_on_arrival ?? false,
  );
  const [selectedFacilities, setSelectedFacilities] = useState<number[]>(() =>
    initialFilters?.facilities
      ? initialFilters.facilities.split(",").map((id) => parseInt(id, 10))
      : [],
  );
  const [selectedAccommodationTypes, setSelectedAccommodationTypes] = useState<
    string[]
  >(() =>
    initialFilters?.hotel_type ? initialFilters.hotel_type.split(",") : [],
  );

  // Debounce timer ref
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const isPriceFilterActive = useMemo(() => {
    return priceRange[0] !== 0 || priceRange[1] !== 10000000;
  }, [priceRange]);
  // Sync local state when initialFilters prop changes (URL navigation)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPriceRange([
      initialFilters?.min_price ?? 0,
      initialFilters?.max_price ?? 10000000,
    ]);
    setSelectedStars(
      initialFilters?.rating
        ? initialFilters.rating.split(",").map((r) => parseInt(r, 10))
        : [],
    );
    setFreeCancellation(initialFilters?.refund_policy ?? false);
    setFamilyAllowed(initialFilters?.family_allowed ?? false);
    setPetsAllowed(initialFilters?.pets_allowed ?? false);
    setPayOnArrival(initialFilters?.pay_on_arrival ?? false);
    setSelectedFacilities(
      initialFilters?.facilities
        ? initialFilters.facilities.split(",").map((id) => parseInt(id, 10))
        : [],
    );
    setSelectedAccommodationTypes(
      initialFilters?.hotel_type ? initialFilters.hotel_type.split(",") : [],
    );
  }, [initialFilters]);

  // Debounced filter change
  const debouncedFilterChange = useCallback(
    (filters: Partial<HotelsFilterState>) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        onFilterChange?.(filters);
      }, 300);
    },
    [onFilterChange],
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const handlePriceRangeChange = useCallback(
    (range: [number, number]) => {
      setPriceRange(range);
      debouncedFilterChange({
        min_price: range[0],
        max_price: range[1],
      });
    },
    [debouncedFilterChange],
  );

  const handleFreeCancellationChange = useCallback(
    (checked: boolean | "indeterminate") => {
      if (typeof checked === "boolean") {
        setFreeCancellation(checked);
        debouncedFilterChange({
          refund_policy: checked || undefined,
        });
      }
    },
    [debouncedFilterChange],
  );

  const handleFamilyAllowedChange = useCallback(
    (checked: boolean | "indeterminate") => {
      if (typeof checked === "boolean") {
        setFamilyAllowed(checked);
        debouncedFilterChange({
          family_allowed: checked || undefined,
        });
      }
    },
    [debouncedFilterChange],
  );

  const handlePetsAllowedChange = useCallback(
    (checked: boolean | "indeterminate") => {
      if (typeof checked === "boolean") {
        setPetsAllowed(checked);
        debouncedFilterChange({
          pets_allowed: checked || undefined,
        });
      }
    },
    [debouncedFilterChange],
  );

  const handlePayOnArrivalChange = useCallback(
    (checked: boolean | "indeterminate") => {
      if (typeof checked === "boolean") {
        setPayOnArrival(checked);
        debouncedFilterChange({
          pay_on_arrival: checked || undefined,
        });
      }
    },
    [debouncedFilterChange],
  );

  const handleStarToggle = useCallback(
    (star: number, checked: boolean | "indeterminate") => {
      if (typeof checked === "boolean") {
        const newStars = checked
          ? [...selectedStars, star]
          : selectedStars.filter((s) => s !== star);
        setSelectedStars(newStars);
        // Send all selected ratings as comma-separated string
        const rating =
          newStars.length > 0
            ? newStars.sort((a, b) => b - a).join(",")
            : undefined;
        debouncedFilterChange({ rating });
      }
    },
    [selectedStars, debouncedFilterChange],
  );

  const handleAccommodationTypeToggle = useCallback(
    (value: string, checked: boolean | "indeterminate") => {
      if (typeof checked === "boolean") {
        const newTypes = checked
          ? [...selectedAccommodationTypes, value]
          : selectedAccommodationTypes.filter((t) => t !== value);
        setSelectedAccommodationTypes(newTypes);
        debouncedFilterChange({
          hotel_type: newTypes.length > 0 ? newTypes.join(",") : undefined,
        });
      }
    },
    [selectedAccommodationTypes, debouncedFilterChange],
  );

  const handleFacilityToggle = useCallback(
    (facilityId: number) => {
      const newFacilities = selectedFacilities.includes(facilityId)
        ? selectedFacilities.filter((id) => id !== facilityId)
        : [...selectedFacilities, facilityId];

      setSelectedFacilities(newFacilities);

      // Convert to comma-separated string
      const facilitiesString =
        newFacilities.length > 0 ? newFacilities.join(",") : undefined;
      debouncedFilterChange({ facilities: facilitiesString });
    },
    [selectedFacilities, debouncedFilterChange],
  );

  const handleClear = useCallback(() => {
    // 1. Reset local UI states
    setPriceRange([0, 10000000]);
    setSelectedStars([]);
    setFreeCancellation(false);
    setFamilyAllowed(false);
    setPetsAllowed(false);
    setPayOnArrival(false);
    setSelectedFacilities([]);
    setSelectedAccommodationTypes([]);

    // 2. Call onFilterChange with specific "undefined" or default values
    // instead of calling onClear() which resets everything.
    onFilterChange?.({
      min_price: undefined,
      max_price: undefined,
      rating: undefined,
      refund_policy: undefined,
      family_allowed: undefined,
      pets_allowed: undefined,
      pay_on_arrival: undefined,
      facilities: undefined,
      hotel_type: undefined,
      // notice we are NOT including city, date_from, or date_to here
    });
  }, [onFilterChange]);

  // Result count display
  const resultCount =
    pagination?.total !== undefined
      ? `${pagination.total} ${t("index.result")}`
      : `0 ${t("index.result")}`;

  return (
    <div className=" hidden md:block mx-auto p-4 md:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-2xl space-y-4 font-[Inter]">
      <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
        <p className="text-sm text-gray-500 dark:text-gray-400 text-end py-1">
          {isLoading ? "..." : resultCount}
        </p>
        <Button
          variant="ghost"
          onClick={handleClear}
          className="text-primary p-0 hover:bg-transparent hover:text-primary h-auto"
        >
          {t("index.clear")}
        </Button>
      </div>

      <FilterSection title={"price"}>
        <div
          className={`transition-opacity duration-300 ${
            !isPriceFilterActive ? "opacity-60" : "opacity-100"
          }`}
        >
          <PriceSlider
            priceRange={priceRange}
            setPriceRange={handlePriceRangeChange}
          />
        </div>
      </FilterSection>

      {/* Star Rating Section */}
      <FilterSection title={"rating_stars"}>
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
      <FilterSection title={"policy"}>
        <div className="grid gap-3">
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
          <div className="flex items-center gap-2">
            <Checkbox
              id="family-allowed"
              checked={familyAllowed}
              onCheckedChange={handleFamilyAllowedChange}
              className="rounded-xs! aspect-square w-4 h-4"
            />
            <Label htmlFor="family-allowed" className="cursor-pointer">
              {t("index.family_allowed")}
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="pets-allowed"
              checked={petsAllowed}
              onCheckedChange={handlePetsAllowedChange}
              className="rounded-xs! aspect-square w-4 h-4"
            />
            <Label htmlFor="pets-allowed" className="cursor-pointer">
              {t("index.pets_allowed")}
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="pay-on-arrival"
              checked={payOnArrival}
              onCheckedChange={handlePayOnArrivalChange}
              className="rounded-xs! aspect-square w-4 h-4"
            />
            <Label htmlFor="pay-on-arrival" className="cursor-pointer">
              {t("index.pay_on_arrival")}
            </Label>
          </div>
        </div>
      </FilterSection>

      {/* Facilities Section */}
      <FilterSection title={"facilities"}>
        {facilitiesLoading ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="w-5 h-5 animate-spin text-primary" />
            <span className="ms-2 text-sm text-gray-500">
              {t("index.loading")}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {facilities.map((facility) => (
              <Button
                key={facility.id}
                onClick={() => handleFacilityToggle(facility.id)}
                variant={
                  selectedFacilities.includes(facility.id)
                    ? "tagSelected"
                    : "tag"
                }
              >
                {facility.name}
              </Button>
            ))}
          </div>
        )}
      </FilterSection>

      {/* Accommodation Types Section */}
      <FilterSection title={"types_of_accommodation"}>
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
