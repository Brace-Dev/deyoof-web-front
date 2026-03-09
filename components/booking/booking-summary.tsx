/* eslint-disable @next/next/no-img-element */
"use client";

// import React from "react";
import { useTranslations } from "next-intl";
// import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import BookingDetailsCard from "./booking-details-card";
import { useCart } from "../cart/cart-context";
import type { ReservationDetails } from "@/types/reservation";

type BookingStatus = "cancelled" | "confirmed" | "draft" | "pending";

// Helper function to format date for display
function formatDate(dateString: string | null): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Props for the presentational component
interface BookingSummaryContentProps {
  status?: BookingStatus;
  hotelName?: string | null;
  hotelLogo?: string | null;
  checkInDate: string | null;
  checkOutDate: string | null;
  nights: number;
  totalPrice: number;
  items: { title: string; quantity: number; pricePerNight: number }[];
  reservation?: ReservationDetails;
}

// Pure presentational component - no data hooks
function BookingSummaryContent({
  status,
  hotelName,
  hotelLogo,
  checkInDate,
  checkOutDate,
  nights,
  totalPrice,
  items,
  reservation,
}: BookingSummaryContentProps) {
  const t = useTranslations();

  // Compute days from nights (days = nights + 1)
  const days = nights + 1;

  // Format check-in date for display
  const checkInFormatted = formatDate(checkInDate);
  const checkOutFormatted = formatDate(checkOutDate);

  return (
    <div className="rounded-lg shadow-md bg-white overflow-hidden h-fit w-full">
      {/* Header */}
      <div className="bg-gray-50 p-4 border-b border-b-black/20">
        <h2 className="text-lg font-bold text-gray-800">
          {t("index.booking_summary")}
        </h2>
      </div>

      {/* Hotel Info */}
      <div className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-md flex items-center justify-center shrink-0">
            <img
              loading="lazy"
              src={hotelLogo || "/imgs/hotel-logo.png"}
              alt={hotelName || t("index.hotel")}
              className="rounded-md object-contain"
            />
          </div>
          <h3 className="font-semibold text-gray-800">
            {hotelName || t("index.hotel")}
          </h3>
        </div>
      </div>

      {/* Conditional Booking Details Card */}
      {/* Rooms List */}
      {/* Check-in/Check-out Info */}

      {status === "confirmed" && reservation ? (
        <BookingDetailsCard reservation={reservation} />
      ) : (
        <>
          <div className="p-4 border-b border-t border-t-black/20 border-b-black/20 space-y-3">
            {items.length > 0 ? (
              items.map((room, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 flex justify-between">
                      <div className="text-sm font-medium text-gray-800">
                        {room.title}
                      </div>
                      <span>{room.quantity} x</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>
                      {(room.pricePerNight * nights).toLocaleString()} IQD
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-2">
                {t("index.no_rooms_selected")}
              </p>
            )}
          </div>
          <div className="p-4 border-b border-b-black/20 space-y-3">
            <h4 className="text-sm font-semibold text-gray-800">
              {t("index.time_arrive_leave_title")}
            </h4>

            {/* Check-in */}
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="flex-1 flex justify-between space-y-1">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-700">
                    {t("index.time_arrival")}
                  </span>
                  {/* Show Time if available */}
                  {reservation?.check_in_date && (
                    <span className="text-[10px] text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {reservation.check_in_date}
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-600">
                  {checkInFormatted || "-"}
                </div>
              </div>
            </div>

            {/* Check-out */}
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="flex-1 flex justify-between space-y-1">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-700">
                    {t("index.time_leave")}
                  </span>
                  {/* Show Time if available */}
                  {reservation?.check_out_date && (
                    <span className="text-[10px] text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {reservation.check_out_date}
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-600">
                  {checkOutFormatted || "-"}
                </div>
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="flex-1 flex justify-between space-y-1">
                <div className="text-sm font-medium text-gray-700">
                  {t("index.duration")}
                </div>
                <div className="text-xs text-gray-600">
                  {days} {t("index.days")} - {nights} {t("index.nights")}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Total Price */}
      <div className="p-4 bg-gray-50">
        <div className="flex items-center justify-between">
          <span className="text-base font-bold text-gray-800">
            {t("index.total")}
          </span>
          <span className="sm:text-xl text-lg font-bold text-blue-800">
            IQD{" "}
            {totalPrice.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </div>
    </div>
  );
}

// Wrapper that uses cart data - calls useCart unconditionally
function BookingSummaryWithCart({ status }: { status?: BookingStatus }) {
  const {
    items,
    hotelName,
    hotelLogo,
    checkInDate,
    checkOutDate,
    nights,
    totalPrice,
  } = useCart();

  return (
    <BookingSummaryContent
      status={status}
      hotelName={hotelName}
      hotelLogo={hotelLogo}
      checkInDate={checkInDate}
      checkOutDate={checkOutDate}
      nights={nights}
      totalPrice={totalPrice}
      items={items}
    />
  );
}

// Main export - decides which version to use based on props
interface BookingSummaryProps {
  status?: BookingStatus;
  reservation?: ReservationDetails;
}

export default function BookingSummary({
  status,
  reservation,
}: BookingSummaryProps) {
  // If reservation is provided, use it directly (no cart needed)
  if (reservation) {
    return (
      <BookingSummaryContent
        status={status}
        hotelName={reservation.hotel_name}
        hotelLogo="/imgs/hotel-logo.png"
        checkInDate={reservation.check_in_date}
        checkOutDate={reservation.check_out_date}
        nights={reservation.nights}
        totalPrice={reservation.amount}
        reservation={reservation}
        items={reservation.rooms.map((r) => ({
          title: r.name,
          quantity: r.quantity,
          pricePerNight: r.price_per_night,
        }))}
      />
    );
  }

  // Otherwise use cart data wrapper
  return <BookingSummaryWithCart status={status} />;
}
