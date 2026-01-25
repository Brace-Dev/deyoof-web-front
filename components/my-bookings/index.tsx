"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { DataTable } from "./table";
import { getColumns } from "./table/columns";
import { useReservations } from "@/hooks";

export default function MyBookings() {
  const t = useTranslations();
  const columns = useMemo(() => getColumns(t), [t]);

  // Use reservations hook
  const {
    reservations,
    isLoading,
    pagination,
    setPage,
  } = useReservations();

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
      </div>
    </>
  );
}
