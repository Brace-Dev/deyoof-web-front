"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Booking type for bookings records
export type Booking = {
  id: string;
  bookingType: string;
  hotelName: string;
  travelerName: string;
  bookingReference: string;
  amount: number;
  currency: string;
  date: string;
  time: string;
  status: "pending" | "accepted" | "cancelled";
};

// Function that creates columns with translations
export const getColumns = (
  t: (key: string) => string
): ColumnDef<Booking>[] => [
  {
    accessorKey: "bookingType",
    header: () => (
      <div className="text-start font-semibold">{t("index.booking_type")}</div>
    ),
    cell: ({ row }) => {
      return (
        <div className="text-sm font-medium text-gray-900">
          {row.original.bookingType}
        </div>
      );
    },
  },
  {
    accessorKey: "hotelName",
    header: () => (
      <div className="text-start font-semibold">{t("index.hotel_name")}</div>
    ),
    cell: ({ row }) => {
      return (
        <div className="text-sm font-medium text-gray-900">
          {row.original.hotelName}
        </div>
      );
    },
  },
  {
    accessorKey: "travelerName",
    header: () => (
      <div className="text-start font-semibold">{t("index.traveler_name")}</div>
    ),
    cell: ({ row }) => {
      return (
        <div className="text-sm font-medium text-gray-900">
          {row.original.travelerName}
        </div>
      );
    },
  },
  {
    accessorKey: "bookingReference",
    header: () => (
      <div className="text-start font-semibold">
        {t("index.booking_details")}
      </div>
    ),
    cell: ({ row }) => {
      return (
        <div className="text-sm font-medium text-blue-600">
          {row.original.bookingReference}
        </div>
      );
    },
  },
  {
    accessorKey: "amount",
    header: () => (
      <div className="text-start font-semibold">{t("index.total_amount")}</div>
    ),
    cell: ({ row }) => {
      const booking = row.original;
      return (
        <div className="text-sm font-medium text-gray-900">
          {booking.currency} {booking.amount.toLocaleString()}
        </div>
      );
    },
  },
  {
    accessorKey: "date",
    header: () => (
      <div className="text-start font-semibold">
        {t("index.order_date_time")}
      </div>
    ),
    cell: ({ row }) => {
      const booking = row.original;
      return (
        <div className="text-sm text-gray-600">
          {booking.date} {booking.time}
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: () => (
      <div className="text-start font-semibold">{t("index.order_status")}</div>
    ),
    cell: ({ row }) => {
      const booking = row.original;
      const statusConfig = {
        pending: {
          label: t("index.status_pending"),
          className: "bg-blue-100 text-blue-800",
        },
        accepted: {
          label: t("index.status_accepted"),
          className: "bg-green-100 text-green-800",
        },
        cancelled: {
          label: t("index.status_cancelled"),
          className: "bg-red-100 text-red-800",
        },
      };

      const config = statusConfig[booking.status];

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
    cell: () => {
      return (
        <div className="flex items-center gap-2">
          <Link href={"/my-bookings/book"} className=" p-0 hover:bg-gray-100">
            <Eye className="h-4 w-4 text-gray-600" />
          </Link>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-gray-100"
          >
            <FileText className="h-4 w-4 text-gray-600" />
          </Button>
        </div>
      );
    },
  },
];
