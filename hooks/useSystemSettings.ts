"use client";

import { useState, useEffect } from "react";
import { getSystemSettings } from "@/components/hotels/api";
import type { SystemSettings } from "@/types/system-settings";

interface UseSystemSettingsReturn {
  settings: SystemSettings | null;
  isLoading: boolean;
  error: string | null;
}

export function useSystemSettings(): UseSystemSettingsReturn {
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSettings() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getSystemSettings();

        if (response.success) {
          setSettings(response.data.settings);
        } else {
          setError(response.message || "Failed to fetch system settings");
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch system settings"
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchSettings();
  }, []);

  return { settings, isLoading, error };
}
