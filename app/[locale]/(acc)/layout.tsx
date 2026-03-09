"use client";

import { useState } from "react";
import { useUser } from "@/hooks";
import AuthDialog from "@/components/auth/auth-dialog";
import { useTranslations } from "next-intl";

interface AccLayoutProps {
  children: React.ReactNode;
}

export default function AccLayout({ children }: AccLayoutProps) {
  const t = useTranslations();
  const { isLoggedIn, isHydrated } = useUser();
  // Derive dialog visibility directly from auth state - no useEffect needed
  const [showAuthDialog, setShowAuthDialog] = useState(true);

  // Show loading state while hydrating
  if (!isHydrated) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If not logged in, show auth dialog
  if (!isLoggedIn) {
    return (
      <>
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-4">
          <h2 className="sm:text-xl text-lg font-bold text-gray-800 mb-2">
            {t("index.please_login")}
          </h2>
          <p className="text-gray-600 mb-4">
            {t("index.login_required_message")}
          </p>
        </div>
        <AuthDialog open={showAuthDialog} onOpenChange={setShowAuthDialog} />
      </>
    );
  }

  // User is authenticated, render children
  return <>{children}</>;
}
