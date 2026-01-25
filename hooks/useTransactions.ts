"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTransactions, chargeBalance } from "@/components/company/api";
import type { Transaction, ChargeBalanceRequest } from "@/types/company";
import type { Pagination } from "@/types/global";
import { queryKeys } from "@/lib/query-keys";

const DEFAULT_LIMIT = 10;

interface UseTransactionsReturn {
  transactions: Transaction[];
  currentBalance: number;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  error: Error | null;
  pagination: Pagination | null;
  page: number;
  setPage: (page: number) => void;
  requestTopup: (data: ChargeBalanceRequest) => Promise<boolean>;
  isTopupLoading: boolean;
  topupError: Error | null;
  refetch: () => void;
}

export function useTransactions(): UseTransactionsReturn {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: queryKeys.transactions(page),
    queryFn: async () => {
      const response = await getTransactions({
        page,
        limit: DEFAULT_LIMIT,
      });

      if (response.success) {
        return {
          transactions: response.data.transactions,
          currentBalance: response.data.current_balance,
          pagination: response.data.pagination,
        };
      }

      throw new Error(response.message || "Failed to fetch transactions");
    },
  });

  const topupMutation = useMutation({
    mutationFn: async (requestData: ChargeBalanceRequest) => {
      const response = await chargeBalance(requestData);

      if (response.success) {
        return response;
      }

      throw new Error(response.message || "Failed to request topup");
    },
    onSuccess: () => {
      // Invalidate and refetch transactions after successful topup
      queryClient.invalidateQueries({ queryKey: queryKeys.transactions(page) });
    },
  });

  const requestTopup = async (requestData: ChargeBalanceRequest): Promise<boolean> => {
    try {
      await topupMutation.mutateAsync(requestData);
      return true;
    } catch {
      return false;
    }
  };

  return {
    transactions: data?.transactions ?? [],
    currentBalance: data?.currentBalance ?? 0,
    isLoading,
    isFetching,
    isError,
    error: error as Error | null,
    pagination: data?.pagination ?? null,
    page,
    setPage,
    requestTopup,
    isTopupLoading: topupMutation.isPending,
    topupError: topupMutation.error as Error | null,
    refetch,
  };
}
