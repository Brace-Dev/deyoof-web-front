"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getReservations } from "@/components/company/api";
import type { Reservation } from "@/types/company";
import type { Pagination } from "@/types/global";
import { queryKeys } from "@/lib/query-keys";

const DEFAULT_LIMIT = 10;

interface UseReservationsReturn {
  reservations: Reservation[];
  isLoading: boolean;
  pagination: Pagination | null;
  page: number;
  setPage: (page: number) => void;
  refetch: () => void;
}

export function useReservations(): UseReservationsReturn {
  const [page, setPage] = useState(1);

  const { data, isLoading, refetch } = useQuery({
    queryKey: queryKeys.reservations(page),
    queryFn: async () => {
      const response = await getReservations({
        page,
        limit: DEFAULT_LIMIT,
      });

      if (response.success) {
        return {
          reservations: response.data.reservations,
          pagination: response.data.pagination,
        };
      }

      throw new Error(response.message || "Failed to fetch reservations");
    },
    placeholderData: (previousData) => previousData,
  });

  return {
    reservations: data?.reservations ?? [],
    isLoading,
    pagination: data?.pagination ?? null,
    page,
    setPage,
    refetch,
  };
}
