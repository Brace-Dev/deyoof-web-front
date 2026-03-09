"use client";
import React from "react";
import { useCart } from "./cart-context";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button";
import { ChevronUp } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from "../ui/alert-dialog";
import { useRouter } from "@/navigation";
import {  useCompanyBalance } from "@/hooks";
import { toast } from "sonner";
import { useIsAuthenticated } from "@/lib/auth-store";

export default function CartBar() {
  const navigate = useRouter();
  const isAuthenticated = useIsAuthenticated();
  
  const { items, totalItems, totalPrice, hotelId, checkInDate, checkOutDate,  nights } =
    useCart();
  const t = useTranslations("index");
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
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
    // 3. CHECK AUTHENTICATION FIRST
    if (!isAuthenticated) {
      toast.error(t("please_login_to_book") || "Please login to continue booking");

      return;
    }

    // 4. Check if balance is insufficient
    if (balance === null || balance < totalPrice) {
      setIsAlertOpen(true);
      return;
    }

    // If authenticated and balance is okay, proceed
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
            <DialogTitle className="sm:text-xl text-lg font-bold text-center">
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
                      </p>
                    </div>
                    <div className="text-left mr-4">
                      <p className="font-semibold text-base text-gray-900">
                        IQD{" "}
                        {(
                          item.pricePerNight *
                          item.quantity *
                          nights
                        ).toLocaleString()}
                        .00
                      </p>
                      {nights > 1 && (
                        <p className="text-[10px] text-gray-500 text-end">
                          {nights} {t("nights")}
                        </p>
                      )}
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
                    IQD {totalPrice.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Insufficient Balance Alert */}
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("insufficient_balance")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("insufficient_balance_alert") ||
                "Your balance is insufficient. Please top up your account to continue."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={() => navigate.push("/my-balance")}
              className="bg-blue-800 hover:bg-blue-900"
            >
              {t("go_to_balance")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Spacer to prevent content from being hidden behind fixed cart */}
      <div className="h-28" />
    </>
  );
}
