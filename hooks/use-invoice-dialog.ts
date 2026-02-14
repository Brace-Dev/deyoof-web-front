import { useState } from 'react';
import type { Reservation } from '@/types/company';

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

  const openInvoiceDialog = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setOpen(true);
  };

  const closeInvoiceDialog = () => {
    setOpen(false);
    setSelectedReservation(null);
  };

  return {
    open,
    selectedReservation,
    openInvoiceDialog,
    closeInvoiceDialog,
    setOpen,
  };
}
