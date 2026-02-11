"use client";

import Breadcrumb from "@/components/breadcrumb";
import MobileApps from "@/components/mobile-apps";
import { useSystemSettings } from "@/hooks";
import { Loader2 } from "lucide-react";

export default function PrivacyPolicy() {
  const { settings, isLoading } = useSystemSettings();

  return (
    <div className="py-6 space-y-6 container mx-auto sm:px-0 px-4">
      <Breadcrumb
        title="index.privacy_policy"
        links={[
          { title: "index.home", link: "/" },
          { title: "index.privacy_policy" },
        ]}
      />
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        settings?.privacy_policy && (
          <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
            <div
              className="prose-content"
              dangerouslySetInnerHTML={{ __html: settings.privacy_policy }}
            />
          </div>
        )
      )}
      <MobileApps />
    </div>
  );
}
