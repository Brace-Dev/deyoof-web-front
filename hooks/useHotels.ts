"use client";

import { useState, useEffect, useCallback } from "react";
import { getHotels } from "@/components/hotels/api";
import { useFilterUrl } from "./useFilterUrl";
import type { Hotel, HotelsFilterState } from "@/types/hotel";
import type { Pagination } from "@/types/global";

const DEFAULT_LIMIT = 20;

interface UseHotelsReturn {
  hotels: Hotel[];
  isLoading: boolean;
  error: string | null;
  pagination: Pagination | null;
  filters: HotelsFilterState;
  page: number;
  setFilters: (filters: Partial<HotelsFilterState>) => void;
  resetFilters: () => void;
  setPage: (page: number) => void;
  refetch: () => void;
}

const defaultFilters: HotelsFilterState = {
  search: undefined,
  city: undefined,
  country: undefined,
  min_price: undefined,
  max_price: undefined,
  rating: undefined,
  hotel_type: undefined,
  facilities: undefined,
  refund_policy: undefined,
  family_allowed: undefined,
  pets_allowed: undefined,
  pay_on_arrival: undefined,
  destination_id: undefined,
  date_from: undefined,
  date_to: undefined,
};

export function useHotels(
  initialParams?: Partial<HotelsFilterState>,
): UseHotelsReturn {
  const { initialFilters: urlFilters, updateUrl } = useFilterUrl();

  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [filters, setFiltersState] = useState<HotelsFilterState>({
    ...defaultFilters,
    ...initialParams,
    ...urlFilters,
  });
  const [page, setPageState] = useState(1);

  const fetchHotels = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getHotels({
        page,
        limit: DEFAULT_LIMIT,
        ...filters,
      });

      if (response.success) {
        setHotels(response.data.hotels);
        setPagination(response.data.pagination);
      } else {
        setError(response.message || "Failed to fetch hotels");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch hotels");
    } finally {
      setIsLoading(false);
    }
  }, [page, filters]);

  // Sync filters state when URL params change (e.g., browser back/forward)
  useEffect(() => {
    setFiltersState({
      ...defaultFilters,
      ...initialParams,
      ...urlFilters,
    });
  }, [urlFilters, initialParams]);

  // Fetch hotels when filters or page change
  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  const setFilters = useCallback(
    (newFilters: Partial<HotelsFilterState>) => {
      setFiltersState((prev) => {
        const updated = { ...prev, ...newFilters };
        // Update URL with new filters
        updateUrl(updated);
        return updated;
      });
      // Reset to page 1 when filters change
      setPageState(1);
    },
    [updateUrl]
  );

  const resetFilters = useCallback(() => {
    setFiltersState(defaultFilters);
    updateUrl(defaultFilters);
    setPageState(1);
  }, [updateUrl]);

  const setPage = useCallback((newPage: number) => {
    setPageState(newPage);
  }, []);

  return {
    hotels,
    isLoading,
    error,
    pagination,
    filters,
    page,
    setFilters,
    resetFilters,
    setPage,
    refetch: fetchHotels,
  };
}
