"use client";
import React from "react";
import { useCart } from "./cart-context";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button";
import { ChevronUp } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { useRouter } from "@/navigation";
import { useCompanyBalance } from "@/hooks";

export default function CartBar() {
  const navigate = useRouter();
  const { items, totalItems, totalPrice, hotelId, checkInDate, checkOutDate } =
    useCart();
  const t = useTranslations("index");
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const { balance, isLoading: balanceLoading } = useCompanyBalance();

  if (totalItems === 0 || !hotelId) {
    return null;
  }

  const buildBookingUrl = () => {
    const params = new URLSearchParams();
    params.set(
      "rooms",
      items.map((item) => `${item.id}:${item.quantity}`).join(","),
    );
    if (checkInDate) params.set("check_in", checkInDate);
    if (checkOutDate) params.set("check_out", checkOutDate);
    return `/hotel/${hotelId}/booking?${params.toString()}`;
  };
  const handleBookingClick = () => {
    // Check if balance is insufficient
    if (balance === null || balance < totalPrice) {
      alert(
        t("insufficient_balance_alert") ||
          "Your balance is insufficient. Please top up your account to continue.",
      );
      navigate.push("/my-balance");
      return;
    }

    // If balance is okay, proceed to booking
    navigate.push(buildBookingUrl());
  };

  return (
    <>
      {/* Cart Bar */}
      <div className="fixed -bottom-6 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        {/* Cart Summary Bar */}
        <div className="p-4 container mx-auto sm:px-0 px-4">
          <div className="max-w-4xl px-4 ms-auto flex flex-col items-center justify-end gap-4">
            <div className="flex justify-between items-start w-full">
              <div>
                <h2 className="font-semibold text-gray-900">{t("total")}</h2>
                <p className="text-sm text-gray-600">{t("includes_tax")}</p>
              </div>
              <button
                onClick={() => setIsDialogOpen(true)}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <ChevronUp className="w-5 h-5 text-gray-600" />
                <p className="text-lg font-bold text-gray-900">
                  IQD {totalPrice.toLocaleString()}
                </p>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 w-full">
              <Button
                // Remove the disabled prop so the button is clickable
                disabled={balanceLoading}
                className="bg-blue-800 w-full rounded-sm hover:bg-blue-900 text-white px-6 py-2"
                onClick={handleBookingClick}
              >
                {balanceLoading ? t("loading") : t("book_now")}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col p-0">
          <DialogHeader className="px-6 pt-6 pb-4 border-b border-b-gray-200">
            <DialogTitle className="text-xl font-bold text-center">
              تفاصيل السعر
            </DialogTitle>
          </DialogHeader>

          {/* Cart Items List */}
          <div className="overflow-y-auto flex-1 px-6">
            <div className="space-y-0 py-4">
              {items.map((item, index) => (
                <React.Fragment key={item.id}>
                  <div className="flex items-start justify-between py-4">
                    <div className="flex-1 text-start">
                      <h4 className="font-bold text-base text-gray-900 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {item.quantity > 1 && `${item.quantity} × `}
                        غرفة سوبيريور، سريرين توأم، إطلالة على المدينة
                      </p>
                    </div>
                    <div className="text-left mr-4">
                      <p className="font-semibold text-base text-gray-900">
                        IQD{" "}
                        {(item.pricePerNight * item.quantity).toLocaleString()}
                        .00
                      </p>
                    </div>
                  </div>
                  {index < items.length - 1 && (
                    <div className="border-t border-gray-200" />
                  )}
                </React.Fragment>
              ))}

              {/* Taxes and Fees */}
              {/* <div className="border-t border-gray-200" /> */}
              {/* <div className="flex items-center justify-between py-4">
                <div className="text-start">
                  <p className="font-semibold text-base text-gray-900">
                    الضرائب والرسوم
                  </p>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-base text-gray-900">
                    IQD {totalPrice.toLocaleString()}.00
                  </p>
                </div>
              </div> */}

              {/* Total */}
              <div className="border-t border-gray-200" />
              <div className="flex items-start justify-between py-4 -mx-6 px-6 rounded-lg">
                <div className="text-start">
                  <p className="font-bold text-lg text-blue-600 mb-1">
                    الإجمالي
                  </p>
                  <p className="text-sm text-gray-600">السعر شامل الضريبة</p>
                </div>
                <div className="text-left">
                  <p className="font-bold text-lg text-blue-600">
                    IQD {totalPrice.toLocaleString()}.00
                  </p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Spacer to prevent content from being hidden behind fixed cart */}
      <div className="h-28" />
    </>
  );
}
