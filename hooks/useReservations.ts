"use client";

import { useState, useEffect, useCallback } from "react";
import { getReservations } from "@/components/company/api";
import type { Reservation } from "@/types/company";
import type { Pagination } from "@/types/global";

const DEFAULT_LIMIT = 10;

interface UseReservationsReturn {
  reservations: Reservation[];
  isLoading: boolean;
  error: string | null;
  pagination: Pagination | null;
  page: number;
  setPage: (page: number) => void;
  refetch: () => void;
}

export function useReservations(): UseReservationsReturn {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [page, setPageState] = useState(1);

  const fetchReservations = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getReservations({
        page,
        limit: DEFAULT_LIMIT,
      });

      if (response.success) {
        setReservations(response.data.reservations);
        setPagination(response.data.pagination);
      } else {
        setError(response.message || "Failed to fetch reservations");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch reservations");
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchReservations();
  }, [fetchReservations]);

  const setPage = useCallback((newPage: number) => {
    setPageState(newPage);
  }, []);

  return {
    reservations,
    isLoading,
    error,
    pagination,
    page,
    setPage,
    refetch: fetchReservations,
  };
}
