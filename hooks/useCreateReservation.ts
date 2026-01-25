"use client";

import { useMutation } from "@tanstack/react-query";
import { createReservation } from "@/components/booking/api";
import type {
  CreateReservationRequest,
  CreateReservationResponse,
  ReservationData,
} from "@/types/reservation";

interface UseCreateReservationReturn {
  createReservation: (
    data: CreateReservationRequest,
  ) => Promise<ReservationData | null>;
  isLoading: boolean;
  isSuccess: boolean;
  data: CreateReservationResponse | null;
  error: Error | null;
  reset: () => void;
}

export function useCreateReservation(): UseCreateReservationReturn {
  const mutation = useMutation({
    mutationFn: async (requestData: CreateReservationRequest) => {
      const response = await createReservation(requestData);

      if (response.success) {
        return response;
      }

      throw new Error(response.message || "Failed to create reservation");
    },
  });

  const createReservationFn = async (
    data: CreateReservationRequest,
  ): Promise<ReservationData | null> => {
    try {
      const result = await mutation.mutateAsync(data);
      return result.data.reservation;
    } catch {
      return null;
    }
  };

  return {
    createReservation: createReservationFn,
    isLoading: mutation.isPending,
    isSuccess: mutation.isSuccess,
    data: mutation.data ?? null,
    error: mutation.error as Error | null,
    reset: mutation.reset,
  };
}
