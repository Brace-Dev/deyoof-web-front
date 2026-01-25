"use client";

import { useState, useEffect, useCallback } from "react";
import { getFacilities } from "@/components/hotels/api";
import type { HotelFacility } from "@/types/hotel";

interface UseFacilitiesReturn {
  facilities: HotelFacility[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFacilities(): UseFacilitiesReturn {
  const [facilities, setFacilities] = useState<HotelFacility[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFacilities = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getFacilities();

      if (response.success) {
        setFacilities(response.data.facilities);
      } else {
        setError(response.message || "Failed to fetch facilities");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch facilities"
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFacilities();
  }, [fetchFacilities]);

  return {
    facilities,
    isLoading,
    error,
    refetch: fetchFacilities,
  };
}
