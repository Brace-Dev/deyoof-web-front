"use client";

import { useState, useEffect } from "react";
import { getDestinations } from "@/components/hotels/api";
import type { Destination } from "@/types/hotel";

interface UseDestinationsReturn {
  destinations: Destination[];
  isLoading: boolean;
  error: string | null;
}

export function useDestinations(): UseDestinationsReturn {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDestinations() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getDestinations();
        if (response.success) {
          setDestinations(response.data.destinations);
        } else {
          setError(response.message || "Failed to fetch destinations");
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch destinations"
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchDestinations();
  }, []);

  return {
    destinations,
    isLoading,
    error,
  };
}
