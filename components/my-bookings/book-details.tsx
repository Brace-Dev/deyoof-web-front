"use client";

import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import GuestInfoDisplay from "./guest-info-display";
import BookingSummary from "../booking/booking-summary";
// import { Pencil, Trash2 } from "lucide-react";
// import Link from "next/link";
import { getReservation } from "../booking/api";
import { queryKeys } from "@/lib/query-keys";

type BookingStatus = "cancelled" | "confirmed" | "draft"

interface BookDetailsProps {
  id: string;
}

export default function BookDetails({ id }: BookDetailsProps) {
  const t = useTranslations();

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: queryKeys.reservation(id),
    queryFn: () => getReservation(id),
    enabled: !!id,
    placeholderData: (previousData) => previousData,
  });

  const reservation = data?.data?.reservation;
  // 1. LOADING STATE
  // Show skeleton if hard loading OR if fetching a new ID and we don't have the data yet
  if (isLoading || (isFetching && !reservation)) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 h-64 bg-gray-200 rounded"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  // 2. ERROR STATE
  // Only show the error message if the query failed AND we don't have data to show.
  // We remove the duplicate check you had below.
  if (isError || (!isFetching && !reservation)) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8 text-gray-500">
          {t("index.error_loading_booking")}
        </div>
      </div>
    );
  }

  // 3. DATA PROCESSING
  // By this point, we know 'reservation' exists.
  const bookingStatus: BookingStatus =
    reservation?.state === "cancelled" ? "cancelled" : "confirmed";

  // Error state
  if (isError || !reservation) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8 text-gray-500">
          {t("index.error_loading_booking")}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold">{t("index.booking_details")}</h2>
          <div
            className={`bg-blue-100  p-2 rounded text-xs
            ${
              reservation.state == "cancelled"
                ? "text-red-500 bg-red-200"
                : reservation.state == "draft"
                  ? "text-blue-500 bg-blue-200"
                  : reservation.state == "confirmed"
                    ? "text-green-500 bg-green-200"
                    : "text-blue-500 bg-blue-200"
            }
            `}
          >
            {reservation.state}
          </div>
        </div>
        <div className="flex gap-4 items-center">
          {/* <Trash2 className="size-5" /> */}
          {/* <Link href={`/my-bookings/${id}/edit`}>
            <Pencil className="size-5" />
          </Link> */}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <GuestInfoDisplay
          firstName={reservation.company_user}
          familyName=""
          phoneNumber={reservation.phone}
          email={reservation.email}
          otherPerson={reservation.customer}
        />
        <BookingSummary status={bookingStatus} reservation={reservation} />
      </div>
    </div>
  );
}
