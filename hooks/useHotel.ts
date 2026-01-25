"use client";

import { useState, useEffect, useCallback } from "react";
import { getHotel } from "@/components/hotels/api";
import type { HotelDetails, RoomInfo } from "@/types/hotel";

interface UseHotelReturn {
  hotel: HotelDetails | null;
  rooms: RoomInfo[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useHotel(hotelId: number | null): UseHotelReturn {
  const [hotel, setHotel] = useState<HotelDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHotel = useCallback(async () => {
    if (!hotelId) {
      setIsLoading(false);
      setError("Hotel ID is required");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getHotel(hotelId);

      if (response.success) {
        setHotel(response.data.hotel);
      } else {
        setError(response.message || "Failed to fetch hotel details");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch hotel details",
      );
    } finally {
      setIsLoading(false);
    }
  }, [hotelId]);

  // Fetch hotel when hotelId changes
  useEffect(() => {
    fetchHotel();
  }, [fetchHotel]);

  return {
    hotel,
    rooms: hotel?.room_info || [],
    isLoading,
    error,
    refetch: fetchHotel,
  };
}
