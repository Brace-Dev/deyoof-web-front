"use client";

import React, { useRef, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";    
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import InvoiceComponent from "./invoice-component";
import type { Reservation, CompanyUser } from "@/types/company";
import { getReservation } from "@/components/booking/api";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";

interface InvoiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reservation: Reservation | null;
  companyUser?: CompanyUser;
}

const InvoiceDialog: React.FC<InvoiceDialogProps> = ({
  open,
  onOpenChange,
  reservation,
  companyUser,
}) => {
  const invoiceRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { data, isLoading, isError } = useQuery({
    queryKey: queryKeys.reservation(reservation?.id?.toString() || ""),
    queryFn: () => getReservation(reservation?.id?.toString() || ""),
    enabled: !!reservation?.id,
  });
  console.log(reservation,"res")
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

  if (!reservation) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl p-0">
        <DialogHeader className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold text-gray-900">
              فاتورة الحجز #{reservation.id.toString().padStart(6, "0")}
            </DialogTitle>
            <Button
              onClick={handleDownloadPNG}
              disabled={isDownloading}
              size="sm"
              className="gap-2"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  جاري التحميل...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  تحميل
                </>
              )}
            </Button>
          </div>
        </DialogHeader>

        <ScrollArea className="h-[calc(90vh-80px)]">
          <div className="p-6">
            <InvoiceComponent
              ref={invoiceRef}
              reservation={reservation}
              companyUser={companyUser}
            />
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default InvoiceDialog;
