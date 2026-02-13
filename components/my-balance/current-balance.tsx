"use client";

import React from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

interface CurrentBalanceProps {
  balance?: number;
  locale?: string;
}

export default function CurrentBalance({
  balance = 0,
  locale = "en",
}: CurrentBalanceProps) {
  const t = useTranslations();
  const numberLocale = locale === "ar" ? "ar-IQ" : "en-US";

  return (
    <div className="bg-white rounded-lg border-black/20 shadow-sm border p-6 flex flex-col items-center justify-center space-y-4">
      {/* Logo/Icon */}
      <div className="relative w-20 h-20">
        <Image
          src="/imgs/deyoof-balance.svg"
          alt="Balance Icon"
          width={80}
          height={80}
          className="object-contain"
          loading="eager"
        />
      </div>

      {/* Balance Label */}
      <div className="text-center">
        <p className="text-gray-600 text-sm mb-2">
          {t("index.current_balance")}
        </p>

        {/* Balance Amount */}
        <div className="flex items-center justify-center gap-2">
          <span className="text-2xl font-bold text-gray-900">
            {balance.toLocaleString(numberLocale)}
          </span>
          <span className="text-lg text-gray-700">{t("index.djd")}</span>
        </div>
      </div>
    </div>
  );
}
