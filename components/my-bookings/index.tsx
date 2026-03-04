"use client";

import { useTranslations } from "next-intl";
import { useQueryClient } from "@tanstack/react-query";
import { DataTable } from "./table";
import { getColumns } from "./table/columns";
import { useReservations } from "@/hooks";
import InvoiceDialog from "./table/invoice-dialog";
import { useInvoiceDialog } from "@/hooks/use-invoice-dialog";

export default function MyBookings() {
  const invoiceDialog = useInvoiceDialog();
  const t = useTranslations();
  const queryClient = useQueryClient();

  const columns = getColumns(t, invoiceDialog.openInvoiceDialog, queryClient);

  // Use reservations hook
  const { reservations, isLoading, pagination, setPage } = useReservations();

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="md:text-2xl text-lg font-bold">
          {t("index.my_bookings")}
        </h2>
      </div>
      <div className="grid grid-cols-1">
        <DataTable
          columns={columns}
          data={reservations}
          pagination={pagination}
          onPageChange={setPage}
          isLoading={isLoading}
        />
        <InvoiceDialog
          open={invoiceDialog.open}
          onOpenChange={invoiceDialog.setOpen}
          reservationId={invoiceDialog.selectedReservation?.id}
        />
      </div>
    </>
  );
}
