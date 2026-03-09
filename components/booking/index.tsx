"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams, useParams, useRouter } from "next/navigation";
import { useCart } from "../cart/cart-context";
import { useHotel } from "@/hooks/useHotel";
import ContactInfo from "./contact-info";
import BookingSummary from "./booking-summary";
import { useCompanyBalance } from "@/hooks";
import { Button } from "../ui/button";

export default function BookingComponent() {
  const t = useTranslations();
  const params = useParams();
  const searchParams = useSearchParams();
  const hasRestoredCart = useRef(false);
  const { balance, isLoading: balanceLoading } = useCompanyBalance();

  const navigate = useRouter();
  const hotelId = params.id ? parseInt(params.id as string, 10) : null;
  const { hotel, rooms: hotelRooms, isLoading } = useHotel(hotelId);

  const { items, addRoom, updateQuantity, setBookingInfo } = useCart();

  // Parse URL params
  const roomsParam = searchParams.get("rooms");
  const checkIn = searchParams.get("check_in");
  const checkOut = searchParams.get("check_out");

  const parsedRooms = useMemo(() => {
    if (!roomsParam) return [];
    return roomsParam.split(",").map((r) => {
      const [id, qty] = r.split(":");
      return { id, quantity: parseInt(qty, 10) || 1 };
    });
  }, [roomsParam]);

  const bookingDates = useMemo(() => {
    if (typeof window === "undefined")
      return { checkIn: null, checkOut: null, nights: 1 };

    const urlParams = new URLSearchParams(window.location.search);
    let checkIn = urlParams.get("date_from");
    let checkOut = urlParams.get("date_to");

    // Fallback: Tomorrow and After Tomorrow
    if (!checkIn || !checkOut) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const afterTomorrow = new Date();
      afterTomorrow.setDate(tomorrow.getDate() + 1);

      checkIn = tomorrow.toISOString().split("T")[0];
      checkOut = afterTomorrow.toISOString().split("T")[0];
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

    return { checkIn, checkOut, nights };
  }, []);

  // Restore cart from URL params when hotel data loads
  useEffect(() => {
    if (
      !hasRestoredCart.current &&
      items.length === 0 &&
      parsedRooms.length > 0 &&
      hotel &&
      hotelRooms.length > 0
    ) {
      hasRestoredCart.current = true;

      // Set booking info using values from the API response
      setBookingInfo({
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelLogo: typeof hotel.logo_url === "string" ? hotel.logo_url : null,
        checkInDate: checkIn || bookingDates.checkIn,
        checkOutDate: checkOut || bookingDates.checkOut,
        checkInTime: hotel.check_in_time,
        checkOutTime: hotel.check_out_time,
        nights: hotel.nights || 1,
        total_price: hotel.estimated_total_price || 0,
      });
      // Add rooms from URL params
      parsedRooms.forEach(({ id, quantity }) => {
        const roomInfo = hotelRooms.find((r) => r.id.toString() === id);
        if (roomInfo) {
          addRoom({
            id,
            title: roomInfo.name,
            pricePerNight: roomInfo.base_price_per_night,
            room_images: roomInfo.images,
            adults: roomInfo.adults_capacity,
            children: roomInfo.children_capacity,
            beds: 1,
          });
          if (quantity > 1) {
            updateQuantity(id, quantity);
          }
        }
      });
    }
  }, [
    hotel,
    hotelRooms,
    parsedRooms,
    items.length,
    checkIn,
    checkOut,
    addRoom,
    updateQuantity,
    setBookingInfo,
    bookingDates,
  ]);

  // Show loading while restoring cart
  if (isLoading && items.length === 0 && parsedRooms.length > 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">{t("index.loading")}</div>
      </div>
    );
  }

  // handle when balance is loading or zero or less than the total price, you can show a message or disable the booking process and navigate to my-balance page to top up the balance

  if (balanceLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">{t("index.loading")}</div>
      </div>
    );
  }
  if (balance !== null && balance <= 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-4">
        <div className="text-gray-500">{t("index.insufficient_balance")}</div>
        <Button
          className="bg-blue-800 rounded-sm hover:bg-blue-900 text-white px-6 py-2"
          onClick={() => navigate.push("/my-balance")}
        >
          {t("index.top_up_balance")}
        </Button>
      </div>
    );
  }

  if (balance !== null) {
    const totalPrice = items.reduce(
      (total, item) => total + item.pricePerNight * item.quantity,
      0,
    );
    if (balance < totalPrice) {
      return (
        <div className="flex flex-col items-center justify-center py-12 gap-4">
          <div className="text-gray-500">{t("index.balance_too_low")}</div>
          <Button
            className="bg-blue-800 rounded-sm hover:bg-blue-900 text-white px-6 py-2"
            onClick={() => navigate.push("/my-balance")}
          >
            {t("index.top_up_balance")}
          </Button>
        </div>
      );
    }
  }
  return (
    <div className="space-y-6">
      <h2 className="sm:text-xl text-lg font-bold">{t("index.guest_info")}</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <ContactInfo />
        <BookingSummary />
      </div>
    </div>
  );
}
