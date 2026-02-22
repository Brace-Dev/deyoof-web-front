"use client";

import React, { useRef, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import InvoiceComponent from "./invoice-component";
import type { CompanyUser } from "@/types/company";
import { getReservation } from "@/components/booking/api";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface InvoiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reservationId?: number;
  companyUser?: CompanyUser;
}

const InvoiceDialog: React.FC<InvoiceDialogProps> = ({
  open,
  onOpenChange,
  reservationId,
  companyUser,
}) => {
  const invoiceRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const {
    data: reservation,
    isLoading,
    isError,
    isFetching,
  } = useQuery({
    // Use a fallback string to avoid invalid keys
    queryKey: queryKeys.reservation(reservationId?.toString() || "loading"),
    queryFn: () =>
      getReservation(reservationId?.toString() || "").then(
        (res) => res.data.reservation,
      ),
    // Only run if we have an ID AND the dialog is actually open
    enabled: !!reservationId && open,
    // This prevents the UI from "flickering" to an error state while loading new data
    placeholderData: (previousData) => previousData,
  });

  console.log(reservation, "res");
  const handleDownloadPNG = async () => {
    if (!invoiceRef.current) return;

    try {
      setIsDownloading(true);

      // Dynamically import html2canvas to keep bundle size smaller
      const html2canvas = (await import("html2canvas")).default;

      // Capture the invoice as canvas
      const canvas = await html2canvas(invoiceRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        onclone: (clonedDocument) => {
          // Remove or simplify CSS variables and modern color functions
          // that html2canvas doesn't support (like lab(), lch(), etc.)
          const style = clonedDocument.createElement("style");
          style.textContent = `
            * {
              color: inherit !important;
              background-color: inherit !important;
              border-color: inherit !important;
            }
          `;
          clonedDocument.head.appendChild(style);
        },
      });

      // Convert canvas to blob
      canvas.toBlob((blob) => {
        if (!blob) return;

        // Create download link
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `invoice-${reservation?.id}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        setIsDownloading(false);
      });
    } catch (error) {
      console.error("Error downloading invoice:", error);
      setIsDownloading(false);
    }
  };

  if (isLoading) {
    return (
      <div>
        <p className="text-center py-4">جاري تحميل الفاتورة...</p>
      </div>
    );
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-h-[90vh] sm:max-w-5xl p-0 overflow-hidden flex flex-col">
        <AlertDialogHeader className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <AlertDialogTitle>
              {/* Show loading text if we are fetching and don't have the specific reservation yet */}
              {isFetching && !reservation
                ? "جاري التحميل..."
                : `فاتورة الحجز #${reservation?.id?.toString().padStart(6, "0")}`}
            </AlertDialogTitle>
            <Button
              onClick={handleDownloadPNG}
              disabled={isDownloading || !reservation || isFetching}
              size="sm"
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              {isDownloading ? "جاري الحفظ..." : "تحميل PNG"}
            </Button>
          </div>
        </AlertDialogHeader>

        <ScrollArea className="  h-[calc(90vh-80px)] w-full pb-4">
          <div className="p-6">
            {/* Refined Content Logic */}
            {(isLoading || isFetching) && !reservation ? (
              <div className="flex flex-col items-center justify-center py-24 gap-4">
                <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
                <p>جاري تحميل بيانات الفاتورة...</p>
              </div>
            ) : isError ? (
              <div className="text-center py-24 text-red-500">
                <p>حدث خطأ أثناء تحميل الفاتورة.</p>
              </div>
            ) : reservation ? (
              <InvoiceComponent
                ref={invoiceRef}
                reservation={reservation}
                companyUser={companyUser}
              />
            ) : null}
          </div>
        </ScrollArea>

        <AlertDialogFooter className="flex w-full px-6 py-4 border-t bg-gray-50">
          <AlertDialogCancel className="me-auto w-auto px-8">
            إغلاق
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
export default InvoiceDialog;
