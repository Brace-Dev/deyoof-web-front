"use client";

import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";

// Transaction type for balance records
export type Transaction = {
  id: string;
  date: string;
  time: string;
  amount: number;
  type: "credit" | "debit";
  description: string;
};

// Function that creates columns with translations
export const getColumns = (
  t: (key: string) => string
): ColumnDef<Transaction>[] => [
  {
    accessorKey: "amount",
    header: () => (
      <div className="text-start font-semibold">
        {t("index.balance_record_date")}
      </div>
    ),
    cell: ({ row }) => {
      const transaction = row.original;
      return (
        <div className="flex items-center gap-3">
          <Image
            src={"/imgs/deyoof-balance.svg"}
            alt=""
            height={100}
            width={100}
            className="w-8"
          />
          <div className="flex flex-col items-start text-sm">
            <span className="font-medium text-gray-900">
              {transaction.description}
            </span>
            <span className="text-gray-500 text-xs">
              {transaction.date} {transaction.time}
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
      return (
        <div className="flex min-w-80 flex-col justify-center items-center text-sm">
          <span className="font-medium text-gray-900">
            {transaction.type === "credit"
              ? `+ ${transaction.amount.toLocaleString()}`
              : `- ${transaction.amount.toLocaleString()}`}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "description",
    header: () => (
      <div className="text-start font-semibold">{t("index.charge_date")}</div>
    ),
    cell: () => {
      return <div>27 Aug 2026 9:51 AM</div>;
    },
  },
];
