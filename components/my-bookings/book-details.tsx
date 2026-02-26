"use client";

import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import GuestInfoDisplay from "./guest-info-display";
import BookingSummary from "../booking/booking-summary";
import { getReservation } from "../booking/api";
import { queryKeys } from "@/lib/query-keys";

// Updated to match your actual reservation states
type BookingStatus = "cancelled" | "confirmed" | "draft" | "pending";

interface BookDetailsProps {
  id: string;
}
function SkeletonLoader() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="h-8 bg-gray-200 rounded w-48"></div> {/* Title */}
          <div className="h-6 bg-gray-200 rounded w-20"></div> {/* Badge */}
        </div>
      </div>

      {/* Grid Content Skeleton */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Guest Info Card Skeleton (Left Side - 2 cols) */}
        <div className="md:col-span-2 space-y-4">
          <div className="rounded-md shadow bg-white border border-gray-100">
            <div className="p-4 border-b border-gray-100">
              <div className="h-5 bg-gray-200 rounded w-32"></div>
            </div>
            <div className="p-4 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="h-4 bg-gray-100 rounded w-16"></div>
                  <div className="h-5 bg-gray-200 rounded w-full"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-100 rounded w-24"></div>
                <div className="h-5 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Summary Skeleton (Right Side - 1 col) */}
        <div className="space-y-4">
          <div className="rounded-md shadow bg-white border border-gray-100">
            <div className="p-4 border-b border-gray-100">
              <div className="h-5 bg-gray-200 rounded w-32"></div>
            </div>
            <div className="p-4 space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex justify-between">
                  <div className="h-4 bg-gray-100 rounded w-20"></div>
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                </div>
              ))}
              <div className="pt-4 border-t border-gray-100 flex justify-between">
                <div className="h-5 bg-gray-200 rounded w-16"></div>
                <div className="h-5 bg-blue-200 rounded w-24"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookDetails({ id }: BookDetailsProps) {
  const t = useTranslations();

  const { data, isLoading, isError, isFetching } = useQuery({
    // Using the id in the queryKey ensures a fresh fetch when the URL changes
    queryKey: queryKeys.reservation(id),
    queryFn: () => getReservation(id),
    enabled: !!id,
    // Prevents the UI from flashing blank between navigation
    placeholderData: (previousData) => previousData,
  });

  const reservation = data?.data?.reservation;

  // Detect if we are currently fetching data for a NEW id that doesn't match the current UI
  const isChangingPage = isFetching && reservation?.id?.toString() !== id;

  // 1. Loading and changing page checks
  if (isLoading || isChangingPage) {
    return <SkeletonLoader />;
  }

  // 2. Error and missing data checks
  if (isError || !reservation) {
    return (
      <div className="text-center py-8 text-gray-500">
        {t("index.error_loading_booking")}
      </div>
    );
  }

  // 3. SUCCESS STATE
  // After the above guards, TypeScript knows 'reservation' is defined.
  const bookingStatus = (reservation.state as BookingStatus) || "draft";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold">{t("index.booking_details")}</h2>
          <div
            className={`p-2 rounded text-xs font-medium
            ${
              reservation.state === "cancelled"
                ? "text-red-500 bg-red-200"
                : reservation.state === "draft"
                  ? "text-blue-500 bg-blue-200"
                  : reservation.state === "confirmed"
                    ? "text-green-500 bg-green-200"
                    : "text-blue-500 bg-blue-200"
            }
            `}
          >
            {reservation.state}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <GuestInfoDisplay
          firstName={reservation.customer.name}
          familyName=""
          phoneNumber={reservation.customer.phone}
          email={reservation.customer.email}
          otherPerson={reservation.customer}
        />
        <BookingSummary status={bookingStatus} reservation={reservation} />
      </div>
    </div>
  );
}
