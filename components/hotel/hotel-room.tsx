"use client";
import { useTranslations } from "next-intl";
import { Users, Check, X, Plus, Minus, Scan } from "lucide-react";
import { Button } from "../ui/button";
import { useCart } from "../cart/cart-context";
import type { RoomInfo } from "@/types/hotel";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { CarouselDots } from "../ui/carousel-dots";
import { EmblaCarouselType } from "embla-carousel";
import { useCallback, useEffect, useState, useMemo } from "react";
import Image from "next/image";

interface HotelInfoProp {
  checkInTime: number;
  checkOutTime: number;
  hotelId: number;
  hotelName: string;
  hotelLogo: string;
}

interface HotelRoomProps extends RoomInfo {
  hotelInfo?: HotelInfoProp | null;
}

// function getDefaultCheckInDate(): string {
//   const today = new Date();
//   return today.toISOString().split("T")[0];
// }

// function getDefaultCheckOutDate(checkIn: string): string {
//   const checkInDate = new Date(checkIn);
//   checkInDate.setDate(checkInDate.getDate() + 1);
//   return checkInDate.toISOString().split("T")[0];
// }

export default function HotelRoom({
  id,
  name,
  adults_capacity,
  children_capacity,
  room_size,
  base_price_per_night,
  images,
  facilities,
  hotelInfo,
  quantity,
  total_price,
  nights,
}: HotelRoomProps) {
  const t = useTranslations("index");
  const {
    setBookingInfo,
    items,
    hotelId: cartHotelId,
    addRoom,
    updateQuantity,
  } = useCart();

  // Carousel state
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const roomId = String(id);
  const cartItem = items.find((item) => item.id === roomId);
  const roomCount = cartItem?.quantity || 0;

  // --- Calculation Logic ---
  // Inside HotelRoom component, update the bookingDates useMemo:

  const bookingDates = useMemo(() => {
    if (typeof window === "undefined")
      return { checkIn: null, checkOut: null, nights: 1 };

    const urlParams = new URLSearchParams(window.location.search);
    let checkIn = urlParams.get("date_from");
    let checkOut = urlParams.get("date_to");

    // Fallback logic for missing dates
    if (!checkIn || !checkOut) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      const afterTomorrow = new Date();
      afterTomorrow.setDate(tomorrow.getDate() + 2);

      checkIn = tomorrow.toISOString().split("T")[0];
      checkOut = afterTomorrow.toISOString().split("T")[0];
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const nightsCount = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

    return { checkIn, checkOut, nights: nightsCount };
  }, []);

  // Calculate prices based on quantity
  // If 0 rooms selected, show price for 1 room as a preview. If > 0, show total for that quantity.
  const displayQuantity = roomCount > 0 ? roomCount : 1;
  const totalNightlyPrice = base_price_per_night * displayQuantity;
  const finalNights =
    bookingDates.checkIn && bookingDates.checkOut
      ? nights || bookingDates.nights
      : 1;
  const unitPrice =
    total_price && nights ? total_price / nights : base_price_per_night;

  const totalStayPrice = unitPrice * finalNights * displayQuantity;
  const room_images = images?.length
    ? images
    : [{ id: 0, name: "Default", sequence: 0, image_url: "/imgs/place.png" }];
  const amenities =
    facilities?.map((f) => ({ name: f.name, available: f.quantity > 0 })) || [];

  const onDotClick = useCallback(
    (index: number) => embla?.scrollTo(index),
    [embla],
  );

  useEffect(() => {
    if (!embla) return;
    const updateSlides = () => {
      setSelectedIndex(embla.selectedScrollSnap());
      setScrollSnaps(embla.scrollSnapList());
    };
    embla.on("select", updateSlides);
    updateSlides();
    return () => {
      embla.off("select", updateSlides);
    };
  }, [embla]);

  const handleIncrement = () => {
    if (items.length === 0 && hotelInfo && !cartHotelId) {
      setBookingInfo({
        hotelId: hotelInfo.hotelId,
        hotelName: hotelInfo.hotelName,
        hotelLogo: hotelInfo.hotelLogo,
        checkInDate: bookingDates.checkIn,
        checkOutDate: bookingDates.checkOut,
        checkInTime: hotelInfo.checkInTime, // Pass to context
        checkOutTime: hotelInfo.checkOutTime, // Pass to context
        nights: bookingDates.nights,
        total_price: null,
      });
    }

    if (roomCount < quantity) {
      if (roomCount === 0) {
        addRoom({
          id: roomId,
          title: name,
          pricePerNight: unitPrice, // Pass the correct night rate to the cart
          room_images,
          adults: adults_capacity,
          children: children_capacity,
          beds: 1,
        });
      } else {
        updateQuantity(roomId, roomCount + 1);
      }
    } else {
      alert(t("room_out_of_stock"));
    }
  };

  const handleDecrement = () => {
    if (roomCount > 0) updateQuantity(roomId, roomCount - 1);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="flex lg:flex-row flex-col gap-4 p-4">
        {/* Carousel Section */}
        <div className="relative sm:min-w-64 min-h-52 h-full shrink-0 rounded-xl overflow-hidden">
          <div className="w-full lg:w-75">
            <Carousel
              dir="ltr"
              className="relative w-full"
              setApi={(api) => setEmbla(api ?? null)}
            >
              <CarouselContent>
                {room_images.map((img, idx) => (
                  <CarouselItem key={idx}>
                    <div className="relative w-full h-48 rounded-lg overflow-hidden">
                      <Image
                        src={img.image_url.replace("http://", "https://")}
                        alt={name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover aspect-video"
                        loading="eager"
                        onLoad={() => console.log("Logo Loaded")} // Use onLoad instead of onLoadingComplete
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="absolute bottom-2 start-1/2 -translate-x-1/2">
                <CarouselDots
                  scrollSnaps={scrollSnaps}
                  selectedIndex={selectedIndex}
                  onDotClick={onDotClick}
                />
              </div>
            </Carousel>
          </div>
        </div>

        {/* Details Section */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{name}</h3>

            <div className="space-y-2 mb-4 border-gray-100 pb-3">
              <div className="flex items-center gap-2 text-gray-700">
                <Users className="w-4 h-4" />
                <span className="text-sm">
                  {adults_capacity} {t("adults")}, {children_capacity}{" "}
                  {t("children")}
                </span>
              </div>
              {room_size > 0 && (
                <div className="flex items-center gap-2 text-gray-700">
                  <Scan className="w-4 h-4" />
                  <span className="text-sm">
                    {room_size} {t("sqm")}
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {amenities.slice(0, 4).map((amenity, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  {amenity.available ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <X className="w-4 h-4 text-gray-400" />
                  )}
                  <span
                    className={
                      amenity.available ? "text-gray-900" : "text-gray-400"
                    }
                  >
                    {amenity.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Price and Quantity Controls */}
            <div className="border-t border-gray-200 pt-4 mt-auto">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">
                    {roomCount > 1
                      ? `${roomCount} ${t("rooms")}`
                      : bookingDates.nights > 1
                        ? `${bookingDates.nights} ${t("nights")}`
                        : `${t("night")}`}{" "}
                  </p>
                  <div className="flex flex-col">
                    {bookingDates.nights > 1 ? (
                      <span className="sm:text-xl text-lg font-black text-blue-400">
                        {totalStayPrice.toLocaleString()} {"IQD  "}
                      </span>
                    ) : (
                      <span className="sm:text-xl text-lg font-black text-blue-400">
                        IQD {totalNightlyPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg border-gray-100">
                  {roomCount > 0 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleDecrement}
                      className="h-8 w-8 bg-blue-200 shadow-sm hover:bg-red-50 hover:text-red-600"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                  )}

                  <span
                    className={`text-sm font-bold min-w-6 text-center ${roomCount > 0 ? "text-gray-900" : "text-gray-400"}`}
                  >
                    {roomCount || 0}
                  </span>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleIncrement}
                    className="h-8 w-8 bg-blue-200 shadow-sm hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
