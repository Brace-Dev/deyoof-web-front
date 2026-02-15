/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { useTranslations } from "next-intl";
// import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface BookDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reservationId?: number;
  orderNumber?: string;
  totalAmount?: number;
}

export default function BookDialog({
  open,
  onOpenChange,
  reservationId,
  orderNumber = "",
  totalAmount = 0,
}: BookDialogProps) {
  const t = useTranslations();
  const router = useRouter();

  const handleViewDetails = () => {
    onOpenChange(false);
    // Navigate to booking details with reservationId if available
    if (reservationId) {
      router.push(`/my-bookings/${reservationId}`);
    } else {
      router.push("/my-bookings");
    }
  };

  const handleReturnHome = () => {
    onOpenChange(false);
    router.push("/");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <div className="flex flex-col items-center space-y-6 py-4">
          {/* Success Icon */}
          <div className="w-32 h-32">
            <img
              loading="lazy"
              src="/imgs/book_success.png"
              alt="Success"
              width={128}
              height={128}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Title */}
          <DialogHeader className="text-center">
            <DialogTitle className="text-2xl font-bold text-green-600">
              {t("index.booking_success")}
            </DialogTitle>
          </DialogHeader>

          {/* Order Details */}
          <div className="w-full space-y-4">
            {/* Order Number */}
            <div className="flex justify-between items-center py-2 border-b border-b-gray-300">
              <span className="text-gray-600">{t("index.order_number")}</span>
              <span className="font-semibold text-gray-800">{orderNumber}</span>
            </div>

            {/* Total Amount */}
            <div className="flex justify-between items-center py-2 border-b border-b-gray-300">
              <span className="text-gray-600">{t("index.total")}</span>
              <span className="font-semibold text-gray-800">
                {totalAmount.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}{" "}
                {t("index.iraqi_dinar")}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="w-full flex gap-3">
            <Button
              className="bg-blue-800 hover:bg-blue-900 text-white h-auto py-2 rounded-md font-semibold"
              onClick={handleViewDetails}
            >
              {t("index.view_details")}
            </Button>

            <Button
              variant="outline"
              className="flex-1 border-2 border-blue-800 text-blue-800 hover:bg-blue-50 h-auto py-2 rounded-md font-semibold"
              onClick={handleReturnHome}
            >
              {t("index.return_to_home")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
