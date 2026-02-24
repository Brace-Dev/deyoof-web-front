/* eslint-disable @next/next/no-img-element */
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
import type { CompanyUser } from "@/types/company";
import { ReservationDetails } from "@/types/reservation";

interface InvoiceComponentProps {
  reservation: ReservationDetails;
  companyUser?: CompanyUser;
}

const InvoiceComponent = forwardRef<HTMLDivElement, InvoiceComponentProps>(
  ({ reservation, companyUser }, ref) => {
    // Format currency helper
    // const  formatCurrency = (amount: number, currency: string = "IQD") => {
    //   return `${amount.toLocaleString("ar-EG")} ${currency}`;
    // };

    // Calculate total rooms and items

    // const totalItems = reservation.roo?ms?.length;
    // const totalQuantity = reservation.roo?ms?.reduce(
    //   (sum, room) => sum + room.quantity,
    //   0,
    // ) || 0;

    return (
      <div
        ref={ref}
        className="w-full bg-white p-8 font-sans space-y-4"
        style={{ direction: "rtl", textAlign: "right" }}
      >
        {/* Header Section */}
        <div className="flex justify-between text-xs items-center gap-4">
          <div className="">
            <div className="flex gap-2 items-center">
              {companyUser?.logo ? (
                <img
                  src={companyUser?.logo}
                  alt="Company Logo"
                  className="h-8 w-8 object-contain"
                />
              ) : (
                <div className="w-3 h-3 bg-gray-400 aspect-square"></div>
              )}
              <h2 className="text-xs font-bold text-gray-900">
                {companyUser?.name || "اسم الشركة السياحية"}
              </h2>
            </div>
            <p className="text-xs">{reservation?.company_user}</p>
            <p className="text-xs">{reservation?.email}</p>
            <p className="text-xs">{reservation?.phone}</p>
          </div>
          <div className="">
            <img
              src={"/imgs/invoice_logo.png"}
              alt={"invoice_logo"}
              className="h-4 object-contain"
              crossOrigin="anonymous"
            />
            <p>www.Doyouf.com</p>
            <p>Doyouf@email.com</p>
            <p>+964 783 140 0500</p>
          </div>
        </div>

        <div className="bg-white shadow space-y-4 p-4 border-gray-200 border rounded-md">
          {/* Invoice Details Grid */}
          <div className="mb-8 grid grid-cols-5 gap-4 border-b pb-4 border-gray-200">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-600">
                الرقم المرجعي
              </span>
              <span className="text-sm font-medium text-gray-900">
                #{reservation.id?.toString().padStart(6, "0")}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-600">
                تاريخ تسجيل الدخول
              </span>
              <span className="text-sm font-medium text-gray-900">
                {reservation.check_in_date}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-600">
                تاريخ تسجيل الخروج
              </span>
              <span className="text-sm font-medium text-gray-900">
                {reservation.check_out_date}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-600">المدة</span>
              <span className="text-sm font-medium text-gray-900">
                {reservation.nights} ليلة
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-600">
                رقم الحجز{" "}
              </span>
              <span className="text-sm font-medium text-gray-900">
                #{reservation.id?.toString().padStart(6, "0")}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-600">
                اسم الفندق{" "}
              </span>
              <span className="text-sm font-medium text-gray-900">
                {reservation.hotel_name}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-600">
                موقع الفندق{" "}
              </span>
              <span className="text-sm font-medium text-gray-900">
                {reservation.hotel_address}
              </span>
            </div>
          </div>

          {/* reserved rooms */}
          <div className="space-y-4">
            <h2>الغرف المحجوزة</h2>
            <Table className="border rounded-md border-gray-200">
              <TableHeader className="bg-gray-100">
                <TableRow>
                  <TableHead className="text-right text-xs font-semibold text-gray-600">
                    نوع الغرفة
                  </TableHead>
                  <TableHead className="text-right text-xs font-semibold text-gray-600">
                    عدد الغرف
                  </TableHead>
                  {/* <TableHead className="text-right text-xs font-semibold text-gray-600">
                    السعر في الليلة
                  </TableHead> */}
                </TableRow>
              </TableHeader>
              <TableBody>
                {reservation.rooms?.map((room) => (
                  <TableRow key={room.id} className="border-t border-gray-300">
                    <TableCell className="py-3 text-right text-sm font-medium text-gray-900">
                      {room.name}
                    </TableCell>
                    <TableCell className="py-3 text-right text-sm text-gray-900">
                      {room.quantity}
                    </TableCell>
                    {/* <TableCell className="py-3 text-right text-sm text-gray-900">
                      {room.price_per_night} IQD
                    </TableCell> */}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {/* <div className="border rounded-md text-gray-200">
              <div className="grid gap-4 grid-cols-4 text-gray-600 bg-gray-200 p-2 rounded-t-md">
                <h3 className="col-span-2">نوع الغرفة</h3>
                <h3>عدد الغرف</h3>
                <h3>السعر في الليلة</h3>
              </div>
              <div className="grid grid-cols-4 gap-4 p-2 text-black">
                {reservation.rooms?.map((room) => (
                  <React.Fragment key={room.id}>
                    <div className="col-span-2">{room.name}</div>
                    <div>{room.quantity}</div>
                    <div>{room.price_per_night} IQD</div>
                  </React.Fragment>
                ))}
              </div>
            </div> */}
          </div>

          {/* Items Table */}
          {reservation.customer && (
            <div className="mb-8">
              <h3 className="mb-4 text-sm font-semibold text-gray-900">
                تفاصيل الضيوف{" "}
              </h3>
              <div className="overflow-hidden rounded border border-gray-300">
                <Table>
                  <TableHeader className="bg-gray-100">
                    <TableRow>
                      <TableHead className="text-right text-xs font-semibold text-gray-600">
                        اسم الضيف
                      </TableHead>
                      {/* <TableHead className="text-right text-xs font-semibold text-gray-600">
                        رقم الضيف
                      </TableHead> */}
                      {/* <TableHead className="text-right text-xs font-semibold text-gray-600">
                        البريد الإلكتروني
                      </TableHead> */}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="border-t border-gray-300">
                      <TableCell className="py-3 text-right text-sm text-gray-900">
                        {reservation.customer.name}
                      </TableCell>
                      {/* <TableCell className="py-3 text-right text-sm text-gray-900">
                        {reservation.customer.phone}
                        </TableCell> */}
                      {/* <TableCell className="py-3 text-right text-sm text-gray-900">
                        {reservation.customer.email}
                        </TableCell> */}
                    </TableRow>
                    {reservation.customer.family &&
                    reservation.customer.family.length > 0
                      ? reservation.customer.family.map((el, index) => (
                          <TableRow
                            key={index}
                            className="border-t border-gray-300"
                          >
                            <TableCell className="py-3 text-right text-sm text-gray-900">
                              {el.name}
                            </TableCell>
                          </TableRow>
                        ))
                      : null}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </div>
        {/* Footer Section */}
        <div className="border-gray-300 pt-6 text-center text-xs text-gray-500">
          <p className="mb-2">شروط وأحكام الاستخدام</p>
          <p>
            في حال وجود أي استفسار، يرجى التواصل مع الشركة عبر البريد الإلكتروني
          </p>
        </div>
      </div>
    );
  },
);

InvoiceComponent.displayName = "InvoiceComponent";

export default InvoiceComponent;
