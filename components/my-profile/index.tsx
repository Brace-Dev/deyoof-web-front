"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Pencil, Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCompanyProfile } from "@/hooks";

export default function MyProfile() {
  const t = useTranslations();
  const { profile, isLoading, error } = useCompanyProfile();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12 bg-white rounded-lg border border-black/20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12 bg-white rounded-lg border border-black/20">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <div className="space-y-6 bg-white p-4 rounded-lg border border-black/20">
      {/* Profile Header */}
      <div className="flex flex-col items-center gap-4 pb-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden">
            <Image
              src={profile.logo}
              alt={profile.name}
              width={500}
              height={500}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <Link
            href="/my-profile/edit"
            className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <Pencil className="w-4 h-4 text-gray-600" />
          </Link>
        </div>
        <h2 className="sm:text-xl text-lg font-semibold text-gray-900">{profile.name}</h2>
      </div>

      {/* Personal Information Card */}
      <div className="bg-gray-100 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6 border-b border-b-black/20 pb-2">
          <h3 className="text-lg font-semibold text-gray-900">
            {t("index.personal_info")}
          </h3>
          <Link href="/my-profile/edit">
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-100 bg-blue-200 p-2"
            >
              <Pencil className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="space-y-4 flex justify-between items-center gap-4 flex-wrap">
          {/* Full Name */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">
              {t("index.full_name")}
            </label>
            <div className="text-base text-gray-900">{profile.name}</div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">
              {t("index.email")}
            </label>
            <div className="text-base text-gray-900">{profile.email}</div>
          </div>

          {/* Phone Number */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">
              {t("index.phone_number")}
            </label>
            <div className="text-base text-gray-900">{profile.phone}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
