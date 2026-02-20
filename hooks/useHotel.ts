"use client";

import { useState, useEffect, useCallback } from "react";
import { getHotel } from "@/components/hotels/api";
import type { HotelDetails, RoomInfo } from "@/types/hotel";
import { useSearchParams } from "next/navigation";

interface UseHotelReturn {
  hotel: HotelDetails | null;
  rooms: RoomInfo[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useHotel(hotelId: number | null): UseHotelReturn {
  const [hotel, setHotel] = useState<HotelDetails | null>(null);
  const [rooms, setRooms] = useState<RoomInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();

  // Get the dates from the current URL
  const date_from = searchParams.get("date_from");
  const date_to = searchParams.get("date_to");

  const fetchHotel = useCallback(async () => {
    if (!hotelId) {
      setIsLoading(false);
      setError("Hotel ID is required");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Pass the dates to the getHotel function
      const hotelResponse = await getHotel(hotelId, {
        date_from,
        date_to,
      });

      if (hotelResponse.success) {
        setHotel(hotelResponse.data.hotel);
      } else {
        setError(hotelResponse.message || "Failed to fetch hotel details");
      }
      if (hotelResponse.success) {
        setRooms(hotelResponse.data.hotel.room_info || []);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch hotel details",
      );
    } finally {
      setIsLoading(false);
    }
  }, [hotelId, date_from, date_to]); // Add dependencies

  // Fetch hotel when hotelId changes
  useEffect(() => {
    fetchHotel();
  }, [fetchHotel]);

  return {
    hotel,
    rooms,
    isLoading,
    error,
    refetch: fetchHotel,
  };
}
