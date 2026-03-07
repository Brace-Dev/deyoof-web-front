"use client";
"use no memo";

import { useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { Pagination as PaginationType } from "@/types/global";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  pagination?: PaginationType | null;
  onPageChange?: (page: number) => void;
  isLoading?: boolean;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  pagination: serverPagination,
  onPageChange,
  isLoading = false,
}: DataTableProps<TData, TValue>) {
  const t = useTranslations();
  const locale = useLocale();
  const dir = locale == "ar" ? "rtl" : "ltr";
  const [clientPagination, setClientPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const isServerPaginated = !!serverPagination && !!onPageChange;

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    ...(isServerPaginated
      ? {
          manualPagination: true,
          pageCount: serverPagination.pages,
        }
      : {
          getPaginationRowModel: getPaginationRowModel(),
          onPaginationChange: setClientPagination,
          state: {
            pagination: clientPagination,
          },
        }),
  });

  const totalPages = isServerPaginated
    ? serverPagination.pages
    : table.getPageCount();
  const currentPage = isServerPaginated
    ? serverPagination.page
    : table.getState().pagination.pageIndex + 1;
  const totalItems = isServerPaginated ? serverPagination.total : data.length;

  const handlePreviousPage = () => {
    if (isServerPaginated) {
      if (currentPage > 1) {
        onPageChange(currentPage - 1);
      }
    } else {
      table.previousPage();
    }
  };

  const handleNextPage = () => {
    if (isServerPaginated) {
      if (currentPage < totalPages) {
        onPageChange(currentPage + 1);
      }
    } else {
      table.nextPage();
    }
  };

  const handlePageClick = (pageNumber: number) => {
    if (isServerPaginated) {
      onPageChange(pageNumber);
    } else {
      table.setPageIndex(pageNumber - 1);
    }
  };

  const canPreviousPage = isServerPaginated
    ? currentPage > 1
    : table.getCanPreviousPage();
  const canNextPage = isServerPaginated
    ? currentPage < totalPages
    : table.getCanNextPage();

  return (
    <div className="space-y-4 bg-white rounded-lg shadow-sm border border-black/20 overflow-x-auto">
      {/* Table */}
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        )}
        <Table dir={dir}>
          <TableHeader className="">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="bg-gray-50 border-b-black/20"
              >
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="hover:bg-gray-50 border-b-black/20"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  {isLoading ? t("index.loading") : t("index.no_results")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-2 py-4 gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          {!isServerPaginated && (
            <Select
              value={`${table.getState().pagination.pageSize}`}
              onValueChange={(value) => {
                table.setPageSize(Number(value));
              }}
            >
              <SelectTrigger className="w-28">
                <SelectValue>
                  {table.getState().pagination.pageSize} {t("index.rows")}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 {t("index.rows")}</SelectItem>
                <SelectItem value="25">25 {t("index.rows")}</SelectItem>
                <SelectItem value="50">50 {t("index.rows")}</SelectItem>
                <SelectItem value="100">100 {t("index.rows")}</SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>

        {/* Page navigation */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handlePreviousPage}
            disabled={!canPreviousPage || isLoading}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="h-4 w-4  rotate-180 rtl:rotate-0" />
          </Button>

          {/* Page numbers */}
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNumber;
              if (totalPages <= 5) {
                pageNumber = i + 1;
              } else if (currentPage <= 3) {
                pageNumber = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNumber = totalPages - 4 + i;
              } else {
                pageNumber = currentPage - 2 + i;
              }

              return (
                <Button
                  key={pageNumber}
                  variant={currentPage === pageNumber ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handlePageClick(pageNumber)}
                  disabled={isLoading}
                  className={`h-8 w-8 p-0 ${
                    currentPage === pageNumber
                      ? "bg-blue-500 hover:bg-blue-600 text-white"
                      : ""
                  }`}
                >
                  {pageNumber}
                </Button>
              );
            })}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleNextPage}
            disabled={!canNextPage || isLoading}
            className="h-8 w-8 p-0"
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-700">
            {t("index.total_results")} {totalItems}
          </span>
        </div>
      </div>
    </div>
  );
}
