"use client";

import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import type { Transaction } from "@/types/company";

// Function that creates columns with translations and locale
export const getColumns = (
  t: (key: string) => string,
): ColumnDef<Transaction>[] => {
  const dateLocale = "en-US";

  return [
    {
      accessorKey: "reason",
      header: () => (
        <div className="text-start font-semibold">
          {t("index.balance_record_date")}
        </div>
      ),
      cell: ({ row }) => {
        const transaction = row.original;
        const formattedDate = new Date(transaction.date).toLocaleDateString(
          dateLocale,
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          },
        );
        const formattedTime = new Date(transaction.date).toLocaleTimeString(
          dateLocale,
          {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          },
        );
        return (
          <div className="flex items-center gap-3">
            <Image
              src={"/imgs/deyoof-balance.svg"}
              alt=""
              height={100}
              width={100}
              className="w-8"
              loading="eager"
            />
            <div className="flex flex-col items-start text-sm">
              <span className="font-medium text-gray-900">
                {transaction.reason}
              </span>
              <span className="text-gray-500 text-xs">
                {formattedDate} {formattedTime}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "amount",
      header: () => <div className="text-start font-semibold"> </div>,
      cell: ({ row }) => {
        const transaction = row.original;
        const isCredit = transaction.transaction_type === "topup";
        const formattedAmount = transaction.amount.toLocaleString(dateLocale);
        return (
          <div className="flex min-w-80 flex-col justify-center items-center text-sm">
            <span
              className={`font-medium ${isCredit ? "text-green-600" : "text-red-600"}`}
            >
              {isCredit ? `+ ${formattedAmount}` : ` ${formattedAmount}`}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "state",
      header: () => (
        <div className="text-start font-semibold">
          {t("index.order_status")}
        </div>
      ),
      cell: ({ row }) => {
        const reservation = row.original;
        const statusConfig: Record<
          string,
          { label: string; className: string }
        > = {
          pending: {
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
      accessorKey: "created_date",
      header: () => (
        <div className="text-start font-semibold">{t("index.charge_date")}</div>
      ),
      cell: ({ row }) => {
        const transaction = row.original;
        const formattedDate = new Date(
          transaction.created_date,
        ).toLocaleDateString(dateLocale, {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
        const formattedTime = new Date(
          transaction.created_date,
        ).toLocaleTimeString(dateLocale, {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });
        return (
          <div>
            {formattedDate} {formattedTime}
          </div>
        );
      },
    },
  ];
};
