"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye, FileText } from "lucide-react";
import type { Reservation } from "@/types/company";
import { Button } from "@/components/ui/button";
import { Link } from "@/navigation";
import { QueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { getReservation } from "@/components/booking/api";

// Function that creates columns with translations
export const getColumns = (
  t: (key: string) => string,
  onDownloadInvoice: (reservation: Reservation) => void,
  queryClient?: QueryClient,
): ColumnDef<Reservation>[] => [
  {
    accessorKey: "hotel_name",
    header: () => (
      <div className="text-start font-semibold">{t("index.hotel_name")}</div>
    ),
    cell: ({ row }) => {
      return (
        <div className="text-sm font-medium text-gray-900">
          {row.original.hotel_name}
        </div>
      );
    },
  },
  {
    accessorKey: "rooms",
    header: () => (
      <div className="text-start font-semibold">{t("index.booking_type")}</div>
    ),
    cell: ({ row }) => {
      const rooms = row.original.rooms;
      const roomInfo =
        rooms.length > 0 ? `${rooms[0].name} (x${rooms[0].quantity})` : "-";
      return (
        <div className="text-sm font-medium text-gray-900">{roomInfo}</div>
      );
    },
  },
  {
    accessorKey: "amount",
    header: () => (
      <div className="text-start font-semibold">{t("index.total_amount")}</div>
    ),
    cell: ({ row }) => {
      const reservation = row.original;
      return (
        <div className="text-sm font-medium text-gray-900">
          {reservation.amount.toLocaleString()}
        </div>
      );
    },
  },
  {
    accessorKey: "created_date",
    header: () => (
      <div className="text-start font-semibold">
        {t("index.order_date_time")}
      </div>
    ),
    cell: ({ row }) => {
      const reservation = row.original;
      const date = new Date(reservation.created_date);
      const formattedDate = date.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      const formattedTime = date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      return (
        <div className="text-sm text-gray-600">
          {formattedDate} {formattedTime}
        </div>
      );
    },
  },
  {
    accessorKey: "state",
    header: () => (
      <div className="text-start font-semibold">{t("index.order_status")}</div>
    ),
    cell: ({ row }) => {
      const reservation = row.original;
      const statusConfig: Record<string, { label: string; className: string }> =
        {
          pending: {
            label: t("index.status_pending"),
            className: "bg-blue-100 text-blue-800",
          },
          draft: {
            label: t("index.status_pending"),
            className: "bg-blue-100 text-blue-800",
          },
          confirmed: {
            label: t("index.status_accepted"),
            className: "bg-green-100 text-green-800",
          },
          cancelled: {
            label: t("index.status_cancelled"),
            className: "bg-red-100 text-red-800",
          },
        };

      const config = statusConfig[reservation.state] || statusConfig.pending;

      return (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}
        >
          {config.label}
        </span>
      );
    },
  },
  {
    accessorKey: "actions",
    header: () => (
      <div className="text-start font-semibold">{t("index.actions")}</div>
    ),
    cell: ({ row }) => {
      const reservation = row.original;
      const state = row.original.state;
      const prefetchReservation = () => {
        queryClient?.prefetchQuery({
          queryKey: queryKeys.reservation(reservation.id.toString()),
          queryFn: () => getReservation(reservation.id.toString()),
          staleTime: 5 * 60 * 1000,
        });
      };
      return (
        <div className="flex items-center gap-2">
          <Link
            href={`/my-bookings/${reservation.id}`}
            className="p-0 hover:bg-gray-100"
            onMouseEnter={prefetchReservation}
          >
            <Eye className="h-4 w-4 text-gray-600" />
          </Link>
          {state.toLowerCase() === "confirmed" && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
              onClick={(e) => {
                e.stopPropagation();
                onDownloadInvoice(reservation);
              }}
              onMouseEnter={prefetchReservation}
              title={t("index.download_invoice")}
            >
              <FileText className="h-4 w-4 text-gray-600" />
            </Button>
          )}
        </div>
      );
    },
  },
];
