"use client";

import { useState, useEffect, useCallback } from "react";
import { getCompanyProfile } from "@/components/company/api";
import type { CompanyUser } from "@/types/company";
import { useIsAuthenticated } from "@/lib/auth-store";

interface UseCompanyProfileReturn {
  profile: CompanyUser | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useCompanyProfile(): UseCompanyProfileReturn {
  const isAuthenticated = useIsAuthenticated();
  const [profile, setProfile] = useState<CompanyUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!isAuthenticated) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getCompanyProfile();

      if (response.success) {
        setProfile(response.data.company_user);
      } else {
        setError(response.message || "Failed to fetch profile");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch profile");
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return {
    profile,
    isLoading,
    error,
    refetch: fetchProfile,
  };
}
