import { useState, useCallback } from "react";
import type { Reservation } from "@/types/company";

interface UseInvoiceDialogReturn {
  open: boolean;
  selectedReservation: Reservation | null;
  openInvoiceDialog: (reservation: Reservation) => void;
  closeInvoiceDialog: () => void;
  setOpen: (open: boolean) => void;
}

export function useInvoiceDialog(): UseInvoiceDialogReturn {
  const [open, setOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] =
    useState<Reservation | null>(null);

  const openInvoiceDialog = useCallback((reservation: Reservation) => {
    setSelectedReservation(reservation);
    setOpen(true);
  }, []);

  const closeInvoiceDialog = useCallback(() => {
    setOpen(false);
    // Clearing the data after the modal animation finishes (approx 200ms)
    // prevents the dialog content from "flickering" or showing an error 
    // empty state while it's still sliding out of view.
    setTimeout(() => {
      setSelectedReservation(null);
    }, 200);
  }, []);

  // We wrap the standard setOpen to ensure that if the user clicks 
  // outside the modal (backdrop), it triggers the same cleanup logic.
  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      closeInvoiceDialog();
    } else {
      setOpen(true);
    }
  };

  return {
    open,
    selectedReservation,
    openInvoiceDialog,
    closeInvoiceDialog,
    setOpen: handleOpenChange, // Use our wrapped version
  };
}