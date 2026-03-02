import React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Clock, Moon, Bed, Building2 } from "lucide-react";
import type { ReservationDetails } from "@/types/reservation";

interface BookingDetailsCardProps {
  reservation: ReservationDetails;
}

export default function BookingDetailsCard({
  reservation,
}: BookingDetailsCardProps) {
  const t = useTranslations();
  const locale = useLocale();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(locale === "ar" ? "ar-IQ" : "en-US", {
      weekday: "long",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  const roomNames = reservation.rooms.map((r) => r.name).join(", ");

  return (
    <div className="border border-black/20 space-y-4 shadow m-4 rounded-md">
      {/* Hotel Name */}
      <div className="flex items-center gap-2 bg-blue-700 py-2 px-4 rounded-t-md text-white">
        <div className="bg-rounded-md text-white shrink-0">
          <Building2 className="w-5 h-5" />
        </div>
        <div>{reservation.hotel_name}</div>
      </div>

      <div className="px-2 space-y-4 pb-4">
        {/* Check-in Date */}
        <div className="flex items-start gap-2">
          <div className="flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-gray-500" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="text-sm text-gray-500">
              {t("index.checkin_arrival")}
            </div>
            <div className="text-sm font-medium text-gray-800">
              {formatDate(reservation.check_in_date)}
            </div>
          </div>
        </div>

        {/* Check-out Date */}
        <div className="flex items-start gap-2">
          <div className="flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-gray-500" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="text-sm text-gray-500">{t("index.time_leave")}</div>
            <div className="text-sm font-medium text-gray-800">
              {formatDate(reservation.check_out_date)}
            </div>
          </div>
        </div>

        {/* Duration */}
        <div className="flex items-start gap-2">
          <div className="flex items-center justify-center shrink-0">
            <Moon className="w-5 h-5 text-gray-500" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="text-sm text-gray-500">{t("index.duration")}</div>
            <div className="text-sm font-medium text-gray-800">
              {reservation.nights} {t("index.night_stay")}
            </div>
          </div>
        </div>

        {/* Bed Type / Room Names */}
        <div className="flex items-start gap-2 border-b border-b-black/20 pb-2">
          <div className="flex items-center justify-center shrink-0">
            <Bed className="w-5 h-5 text-gray-500" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="text-sm text-gray-500">{t("index.bed_type")}</div>
            <div className="text-sm font-medium text-gray-800">
              {roomNames}
            </div>
          </div>
        </div>

        {/* Booking Code */}
        <div className="bg-gray-100 rounded-lg p-4 mt-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-bold text-gray-900">
                {reservation.id}
              </div>
              <div className="text-sm text-gray-700">
                {t("index.booking_code")}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-blue-800 text-white p-2 rounded">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
