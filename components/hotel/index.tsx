"use client";

import React from "react";
import HotelInfo from "./hotel-info";
import HotelRoom from "./hotel-room";
import { useTranslations } from "next-intl";
import { useHotel } from "@/hooks";
// import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { HotelSkeleton } from "./hotel-skeleton";

interface HotelComponentProps {
  hotelId: number;
}

export default function HotelComponent({ hotelId }: HotelComponentProps) {
  const t = useTranslations();
  const { hotel, rooms, isLoading, error, refetch } = useHotel(hotelId);

  // Extract hotel info for passing to room components
  const hotelInfo = hotel
    ? {
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelLogo: hotel.logo_url || "/imgs/hotel-logo.png",
        // Map these from your API response
        checkInTime: hotel.check_in_time || 14,
        checkOutTime: hotel.check_out_time || 12,
      }
    : null;

  if (isLoading) {
    return <HotelSkeleton />; // Replace Loader2 with Skeleton
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-100 gap-4">
        <p className="text-red-600">{error}</p>
        <Button onClick={refetch} variant="outline">
          {t("index.try_again")}
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-4">
        <div className="lg:col-span-1 order-last lg:order-first">
          <HotelInfo
            key={hotel?.id}
            hotel={hotel}
            rooms={rooms}
            hotelInfo={hotelInfo}
          />
        </div>
        <div className="md:block hidden bg-white rounded-md shadow lg:col-span-3 space-y-4">
          <div className="border-b border-b-black/20 pb-2 p-4">
            <h3 className="text-lg font-bold">{t("index.available_rooms")}</h3>
          </div>
          <div className="p-4 space-y-4">
            {rooms.length > 0 ? (
              rooms.map((room) => (
                <HotelRoom key={room.id} {...room} hotelInfo={hotelInfo} />
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">
                {t("index.no_rooms_available")}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
