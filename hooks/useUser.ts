"use client";

import { useMemo } from "react";
import {
  useUser as useUserStore,
  useIsAuthenticated,
  useIsHydrated,
  usePendingVerification,
  usePendingEmailChange,
} from "@/lib/auth-store";

export function useUser() {
  const user = useUserStore();
  const isAuthenticated = useIsAuthenticated();
  const isHydrated = useIsHydrated();
  const pendingVerification = usePendingVerification();
  const pendingEmailChange = usePendingEmailChange();

  return useMemo(
    () => ({
      user,
      isAuthenticated,
      isLoggedIn: isAuthenticated && !!user,
      isHydrated,
      pendingEmail: pendingVerification?.email ?? null,
      hasPendingVerification: !!pendingVerification?.email,
      pendingEmailChange: pendingEmailChange?.email ?? null,
      hasPendingEmailChange: !!pendingEmailChange?.email,
    }),
    [user, isAuthenticated, isHydrated, pendingVerification, pendingEmailChange]
  );
}
