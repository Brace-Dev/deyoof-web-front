"use client";

import { createContext, useContext, type ReactNode } from "react";
import { usePasswordReset } from "@/hooks";

type PasswordResetContextType = ReturnType<typeof usePasswordReset>;

const PasswordResetContext = createContext<PasswordResetContextType | null>(
  null
);

export function PasswordResetProvider({ children }: { children: ReactNode }) {
  const passwordReset = usePasswordReset();

  return (
    <PasswordResetContext.Provider value={passwordReset}>
      {children}
    </PasswordResetContext.Provider>
  );
}

export function usePasswordResetContext() {
  const context = useContext(PasswordResetContext);
  if (!context) {
    throw new Error(
      "usePasswordResetContext must be used within a PasswordResetProvider"
    );
  }
  return context;
}
