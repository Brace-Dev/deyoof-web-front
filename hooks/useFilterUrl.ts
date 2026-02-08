"use client";

import { useCallback, useMemo } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { HotelsFilterState } from "@/types/hotel";

/**
 * Parse URL search params into HotelsFilterState
 */
function parseUrlToFilters(
  searchParams: URLSearchParams
): Partial<HotelsFilterState> {
  const filters: Partial<HotelsFilterState> = {};

  const search = searchParams.get("search");
  if (search) filters.search = search;

  const city = searchParams.get("city");
  if (city) filters.city = city;

  const country = searchParams.get("country");
  if (country) filters.country = country;

  const minPrice = searchParams.get("min_price");
  if (minPrice) filters.min_price = parseInt(minPrice, 10);

  const maxPrice = searchParams.get("max_price");
  if (maxPrice) filters.max_price = parseInt(maxPrice, 10);

  const rating = searchParams.get("rating");
  if (rating) filters.rating = rating;

  const hotelType = searchParams.get("hotel_type");
  if (hotelType) filters.hotel_type = hotelType;

  const facilities = searchParams.get("facilities");
  if (facilities) filters.facilities = facilities;

  const refundPolicy = searchParams.get("refund_policy");
  if (refundPolicy === "true") filters.refund_policy = true;

  const familyAllowed = searchParams.get("family_allowed");
  if (familyAllowed === "true") filters.family_allowed = true;

  const petsAllowed = searchParams.get("pets_allowed");
  if (petsAllowed === "true") filters.pets_allowed = true;

  const payOnArrival = searchParams.get("pay_on_arrival");
  if (payOnArrival === "true") filters.pay_on_arrival = true;

  const destinationId = searchParams.get("destination_id");
  if (destinationId) filters.destination_id = parseInt(destinationId, 10);

  const dateFrom = searchParams.get("date_from");
  if (dateFrom) filters.date_from = dateFrom;

  const dateTo = searchParams.get("date_to");
  if (dateTo) filters.date_to = dateTo;

  return filters;
}

/**
 * Convert HotelsFilterState to URL search params
 */
function filtersToUrlParams(filters: HotelsFilterState): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.search) params.set("search", filters.search);
  if (filters.city) params.set("city", filters.city);
  if (filters.country) params.set("country", filters.country);
  if (filters.min_price !== undefined)
    params.set("min_price", filters.min_price.toString());
  if (filters.max_price !== undefined)
    params.set("max_price", filters.max_price.toString());
  if (filters.rating) params.set("rating", filters.rating);
  if (filters.hotel_type) params.set("hotel_type", filters.hotel_type);
  if (filters.facilities) params.set("facilities", filters.facilities);
  if (filters.refund_policy) params.set("refund_policy", "true");
  if (filters.family_allowed) params.set("family_allowed", "true");
  if (filters.pets_allowed) params.set("pets_allowed", "true");
  if (filters.pay_on_arrival) params.set("pay_on_arrival", "true");
  if (filters.destination_id !== undefined)
    params.set("destination_id", filters.destination_id.toString());
  if (filters.date_from) params.set("date_from", filters.date_from);
  if (filters.date_to) params.set("date_to", filters.date_to);

  return params;
}

interface UseFilterUrlReturn {
  initialFilters: Partial<HotelsFilterState>;
  updateUrl: (filters: HotelsFilterState) => void;
}

export function useFilterUrl(): UseFilterUrlReturn {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Parse initial filters from URL
  const initialFilters = useMemo(
    () => parseUrlToFilters(searchParams),
    [searchParams]
  );

  // Update URL with new filters
  const updateUrl = useCallback(
    (filters: HotelsFilterState) => {
      const params = filtersToUrlParams(filters);
      const queryString = params.toString();
      const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
      router.replace(newUrl, { scroll: false });
    },
    [router, pathname]
  );

  return {
    initialFilters,
    updateUrl,
  };
}
