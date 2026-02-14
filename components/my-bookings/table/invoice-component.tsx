"use client";

import React, { forwardRef } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Reservation, CompanyUser } from "@/types/company";

interface InvoiceComponentProps {
  reservation: Reservation;
  companyUser?: CompanyUser;
}

const InvoiceComponent = forwardRef<HTMLDivElement, InvoiceComponentProps>(
  ({ reservation, companyUser }, ref) => {
    // Format date helper
    const formatDate = (dateString: string) => {
      const date = new Date(dateString);
      return date.toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    };

    // Format currency helper
    const formatCurrency = (amount: number, currency: string = "IQD") => {
      return `${amount.toLocaleString("ar-EG")} ${currency}`;
    };

    // Calculate total rooms and items
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const totalItems = reservation.rooms.length;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const totalQuantity = reservation.rooms.reduce(
      (sum, room) => sum + room.quantity,
      0,
    );

    return (
      <div
        ref={ref}
        className="w-full bg-white p-8 font-sans"
        style={{ direction: "rtl", textAlign: "right" }}
      >
        {/* Header Section */}
        <div className="mb-8 border-b border-gray-300 pb-6">
          <div className="flex items-start justify-between">
            {/* Company Logo and Info */}
            <div className="flex items-center gap-4">
              {companyUser?.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={companyUser.logo}
                  alt={companyUser.name}
                  className="h-16 w-16 object-contain"
                  crossOrigin="anonymous"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded border border-gray-300 bg-gray-100">
                  <span className="text-sm font-semibold text-gray-600">
                    شعار
                  </span>
                </div>
              )}
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {companyUser?.name || "اسم الشركة السياحية"}
                </h1>
                <p className="text-sm text-gray-600">{companyUser?.email}</p>
                <p className="text-sm text-gray-600">
                  {companyUser?.phone || "+966 XXX XXX XXXX"}
                </p>
              </div>
            </div>

            {/* Invoice Title */}
            <div className="text-right">
              <h2 className="text-3xl font-bold text-gray-900">فاتورة</h2>
              <p className="text-sm text-gray-500">Invoice</p>
            </div>
          </div>
        </div>

        {/* Invoice Details Grid */}
        <div className="mb-8 grid grid-cols-4 gap-4">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-600">
              الرقم المرجعي
            </span>
            <span className="text-sm font-medium text-gray-900">
              #{reservation.id.toString().padStart(6, "0")}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-600">
              تاريخ الفاتورة
            </span>
            <span className="text-sm font-medium text-gray-900">
              {formatDate(reservation.created_date)}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-600">
              تاريخ التسجيل
            </span>
            <span className="text-sm font-medium text-gray-900">
              {formatDate(reservation.created_date)}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-600">الحالة</span>
            <span className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold">
              {reservation.state === "confirmed" && (
                <span className="bg-green-100 text-green-800">مؤكد</span>
              )}
              {reservation.state === "pending" && (
                <span className="bg-yellow-100 text-yellow-800">
                  قيد الانتظار
                </span>
              )}
              {reservation.state === "cancelled" && (
                <span className="bg-red-100 text-red-800">ملغي</span>
              )}
            </span>
          </div>
        </div>

        {/* Hotel Summary Section */}
        <div className="mb-8 border-b border-gray-300 pb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                {reservation.hotel_name}
              </h3>
              <p className="text-xs text-gray-600">فندق</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-gray-600">نوع الحجز</p>
              <p className="text-sm text-gray-900">غرفة فندقية</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-8">
          <h3 className="mb-4 text-sm font-semibold text-gray-900">
            تفاصيل الغرف
          </h3>
          <div className="overflow-hidden rounded border border-gray-300">
            <Table>
              <TableHeader className="bg-gray-100">
                <TableRow>
                  <TableHead className="text-right text-xs font-semibold text-gray-600">
                    #
                  </TableHead>
                  <TableHead className="text-right text-xs font-semibold text-gray-600">
                    اسم الغرفة
                  </TableHead>
                  <TableHead className="text-right text-xs font-semibold text-gray-600">
                    الكمية
                  </TableHead>
                  <TableHead className="text-right text-xs font-semibold text-gray-600">
                    السعر لليلة الواحدة
                  </TableHead>
                  <TableHead className="text-right text-xs font-semibold text-gray-600">
                    الإجمالي
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reservation.rooms.map((room, index) => (
                  <TableRow key={room.id} className="border-t border-gray-300">
                    <TableCell className="py-3 text-right text-sm text-gray-900">
                      {index + 1}
                    </TableCell>
                    <TableCell className="py-3 text-right text-sm font-medium text-gray-900">
                      {room.name}
                    </TableCell>
                    <TableCell className="py-3 text-right text-sm text-gray-900">
                      {room.quantity}
                    </TableCell>
                    <TableCell className="py-3 text-right text-sm text-gray-900">
                      {formatCurrency(room.price_per_night, "IQD")}
                    </TableCell>
                    <TableCell className="py-3 text-right text-sm font-semibold text-gray-900">
                      {formatCurrency(
                        room.price_per_night * room.quantity,
                        "IQD",
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Summary Section */}
        <div className="mb-8 flex justify-end">
          <div className="w-64">
            <div className="flex justify-between border-t border-gray-300 pt-4">
              <span className="text-sm font-semibold text-gray-900">
                إجمالي المبلغ:
              </span>
              <span className="text-lg font-bold text-gray-900">
                {formatCurrency(
                  reservation.amount,
                  companyUser?.currency || "IQD",
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Section */}
        <div className="border-t border-gray-300 pt-6 text-center text-xs text-gray-500">
          <p className="mb-2">شروط وأحكام الاستخدام</p>
          <p>
            في حال وجود أي استفسار، يرجى التواصل مع الشركة عبر البريد الإلكتروني
          </p>
          <p className="mt-4 text-gray-400">
            تم إنشاء هذه الفاتورة بواسطة النظام الآلي
          </p>
        </div>
      </div>
    );
  },
);

InvoiceComponent.displayName = "InvoiceComponent";

export default InvoiceComponent;
