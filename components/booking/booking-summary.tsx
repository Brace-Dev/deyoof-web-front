import React from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import BookingDetailsCard from "./booking-details-card";

type BookingStatus = "onrequest" | "accepted";

interface BookingSummaryProps {
  status?: BookingStatus;
}

export default function BookingSummary({ status }: BookingSummaryProps = {}) {
  const t = useTranslations();

  // Mock data - replace with actual props/data
  const bookingData = {
    hotelName: "فندق روتانا إربيل",
    hotelLogo: "/imgs/hotel-logo.png",
    rooms: [
      {
        name: "غرفة قياسية مطلة على المدينة",
        quantity: 1,
        price: 7240,
      },
      {
        name: "غرفة مزدوجة مطلة على المدينة",
        quantity: 1,
        price: 7240,
      },
    ],
    checkIn: {
      date: "20 أغسطس، 2025",
      time: "الساعة 11 صباحا",
    },
    duration: {
      days: 4,
      nights: 3,
    },
    total: 320000.0,
  };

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
            <Image
              src={bookingData.hotelLogo}
              alt={bookingData.hotelName}
              width={48}
              height={48}
              className="rounded-md object-contain"
            />
          </div>
          <h3 className="font-semibold text-gray-800">
            {bookingData.hotelName}
          </h3>
        </div>
      </div>

      {/* Conditional Booking Details Card */}
      {/* Rooms List */}
      {/* Check-in/Check-out Info */}

      {status === "accepted" ? (
        <BookingDetailsCard />
      ) : (
        <>
          <div className="p-4 border-b border-t border-t-black/20 border-b-black/20 space-y-3">
            {bookingData.rooms.map((room, index) => (
              <div key={index} className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 flex justify-between">
                    <div className="text-sm font-medium text-gray-800">
                      {room.name}
                    </div>
                    <span>{room.quantity} x</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{room.price.toLocaleString()} م</span>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-b border-b-black/20 space-y-3">
            <h4 className="text-sm font-semibold text-gray-800">
              {t("index.time_arrive_leave_title")}
            </h4>

            {/* Check-in */}
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="flex-1 flex justify-between space-y-1">
                <div className="text-sm font-medium text-gray-700">
                  {t("index.time_arrival")}
                </div>
                <div className="text-xs text-gray-600">
                  {bookingData.checkIn.date} - {bookingData.checkIn.time}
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
                  {bookingData.duration.days} أيام -{" "}
                  {bookingData.duration.nights} ليالي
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
          <span className="text-xl font-bold text-blue-800">
            IQD{" "}
            {bookingData.total.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
