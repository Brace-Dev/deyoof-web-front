"use client";

import { useState, useEffect, useCallback } from "react";
import { getCompanyBalance } from "@/components/company/api";
import { useIsAuthenticated } from "@/lib/auth-store";

interface UseCompanyBalanceReturn {
  balance: number;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useCompanyBalance(): UseCompanyBalanceReturn {
  const isAuthenticated = useIsAuthenticated();
  const [balance, setBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBalance = useCallback(async () => {
    if (!isAuthenticated) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getCompanyBalance();
      if (response.success) {
        setBalance(response.data.company_user.balance);
      } else {
        setError(response.message || "Failed to fetch balance");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch balance");
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  return { balance, isLoading, error, refetch: fetchBalance };
}
