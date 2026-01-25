"use client";

import { useState, useEffect, useCallback } from "react";
import { getHotels } from "@/components/hotels/api";
import type { Hotel } from "@/types/hotel";

const DEFAULT_LIMIT = 10;

interface UseExclusiveOffersReturn {
  hotels: Hotel[];
  isLoading: boolean;
  error: string | null;
}

export function useExclusiveOffers(
  hotelType?: string
): UseExclusiveOffersReturn {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHotels = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getHotels({
        limit: DEFAULT_LIMIT,
        hotel_type: hotelType,
      });

      if (response.success) {
        setHotels(response.data.hotels);
      } else {
        setError(response.message || "Failed to fetch hotels");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch hotels");
    } finally {
      setIsLoading(false);
    }
  }, [hotelType]);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  return {
    hotels,
    isLoading,
    error,
  };
}
