"use client";

import { useState, useEffect } from "react";
import { getMarketingContent } from "@/components/hotels/api";
import type { MarketingContent } from "@/types/marketing";

interface UseMarketingContentReturn {
  sponsors: MarketingContent[];
  banners: MarketingContent[];
  airlines: MarketingContent[];
  partners: MarketingContent[];
  testimonials: MarketingContent[];
  isLoading: boolean;
  error: string | null;
}

export function useMarketingContent(): UseMarketingContentReturn {
  const [data, setData] = useState<MarketingContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMarketingContent() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getMarketingContent();
        if (response.success) {
          setData(response.data);
        } else {
          setError(response.message || "Failed to fetch marketing content");
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch marketing content"
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchMarketingContent();
  }, []);

  const sponsors = data.filter((item) => item.content_type === "reservation_channel");
  const banners = data.filter((item) => item.content_type === "banners");
  const airlines = data.filter((item) => item.content_type === "air_lines");
  const partners = data.filter((item) => item.content_type === "partners");
  const testimonials = data.filter((item) => item.content_type === "customers_opinion");

  return {
    sponsors,
    banners,
    airlines,
    partners,
    testimonials,
    isLoading,
    error,
  };
}
