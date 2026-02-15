"use client";
// import React, { useState } from "react";
// import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  // Heart,
  Users,
  Check,
  X,
  Plus,
  Minus,
  Scan,
} from "lucide-react";
import { Button } from "../ui/button";
import { useCart } from "../cart/cart-context";
import type { RoomInfo } from "@/types/hotel";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { CarouselDots } from "../ui/carousel-dots";
import { EmblaCarouselType } from "embla-carousel";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

interface HotelInfoProp {
  hotelId: number;
  hotelName: string;
  hotelLogo: string;
}

interface HotelRoomProps extends RoomInfo {
  hotelInfo?: HotelInfoProp | null;
}

// Helper function to get default check-in date (today)
function getDefaultCheckInDate(): string {
  const today = new Date();
  return today.toISOString().split("T")[0];
}

// Helper function to get default check-out date (tomorrow)
function getDefaultCheckOutDate(checkIn: string): string {
  const checkInDate = new Date(checkIn);
  checkInDate.setDate(checkInDate.getDate() + 1);
  return checkInDate.toISOString().split("T")[0];
}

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
  quantity
}: HotelRoomProps) {
  // Derived values for display
  const title = name;
  const adults = adults_capacity;
  const children = children_capacity;
  const pricePerNight = base_price_per_night;
  const roomQuantity = quantity;
  const room_images =
    images && images.length > 0
      ? images
      : [
          {
            id: 0,
            name: "Default Image",
            sequence: 0,
            image_url: "/imgs/place.png",
          },
        ]; // Fallback image if none provided
  // Carousel state
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  console.log(room_images);
  // Connect dots → carousel
  const onDotClick = useCallback(
    (index: number) => {
      if (embla) embla.scrollTo(index);
    },
    [embla],
  );

  // Sync selected index & snaps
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

  // Convert facilities to amenities format for display
  const amenities =
    facilities?.map((f) => ({
      name: f.name,
      available: f.quantity > 0,
    })) || [];
  // const [isFavorite, setIsFavorite] = useState(false);
  const {
    items,
    addRoom,
    updateQuantity,
    hotelId: cartHotelId,
    setBookingInfo,
  } = useCart();
  const t = useTranslations("index");

  // Convert id to string for cart compatibility
  const roomId = String(id);

  // Get current quantity from cart
  const cartItem = items.find((item) => item.id === roomId);
  const roomCount = cartItem?.quantity || 0;

  const handleIncrement = () => {
    // Set booking info if this is the first room being added and hotel info is available
    if (items.length === 0 && hotelInfo && !cartHotelId) {
      // Get dates from URL params if available, or use defaults
      const urlParams = new URLSearchParams(window.location.search);
      const checkIn = urlParams.get("check_in") || getDefaultCheckInDate();
      const checkOut =
        urlParams.get("check_out") || getDefaultCheckOutDate(checkIn);

      setBookingInfo({
        hotelId: hotelInfo.hotelId,
        hotelName: hotelInfo.hotelName,
        hotelLogo: hotelInfo.hotelLogo,
        checkInDate: checkIn,
        checkOutDate: checkOut,
      });
    }

    if (roomCount === 0 ) {
      if(roomCount < roomQuantity){

        addRoom({
          id: roomId,
          title,
          pricePerNight,
          room_images,
          adults,
          children,
          beds: 1, // Default bed count as it's not in API response
        });
      }else{
        // If room is out of stock, you might want to show a message or disable the button instead of adding to cart
        alert(t("room_out_of_stock"));
      }
    } else {
        if(roomCount < roomQuantity){
          updateQuantity(roomId, roomCount + 1);}
        else{
          alert(t("room_out_of_stock"));
        }
    }
  };

  const handleDecrement = () => {
    if (roomCount > 0) {
      updateQuantity(roomId, roomCount - 1);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="flex lg:flex-row flex-col gap-4 p-4">
        {/* Room Image - Right Side */}
        <div className="relative sm:min-w-64 min-h-52 h-full shrink-0 rounded-xl overflow-hidden">
          {/* <Image
            src={image}
            alt={title}
            width={100}
            height={100}
            loading="lazy"
            className="object-cover w-full h-full rounded-xl"
          /> */}
          <div className="w-75">
            <Carousel
              dir={"ltr"}
              className="relative w-full"
              setApi={(api) => setEmbla(api ?? null)}
            >
              <CarouselContent>
                {room_images.map((img, idx) => (
                  <CarouselItem key={idx}>
                    <div className="relative w-full h-48 rounded-lg overflow-hidden">
                      <Image
                        src={img.image_url || "/imgs/place.png"}
                        alt={`Room image ${idx + 1}`}
                        width={500}
                        height={500}
                        className="object-cover"
                        loading="lazy"
                        unoptimized
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="absolute bottom-0 start-[50%] -translate-x-1/2">
                <CarouselDots
                  scrollSnaps={scrollSnaps}
                  selectedIndex={selectedIndex}
                  onDotClick={onDotClick}
                />
              </div>
            </Carousel>
          </div>

          {/* <Button
            variant="ghost"
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-3 left-3 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center p-0"
            aria-label="Add to favorites"
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
              }`}
            />
          </Button> */}
        </div>

        {/* Room Details - Left Side */}
        <div className="flex-1 flex flex-col justify-between">
          {/* Title and ID */}
          <div>
            <div className="flex flex-col justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              {/* <span className="text-sm font-normal text-gray-500 mr-2">
                {id}
              </span> */}
            </div>

            {/* Guest Information */}
            <div className="space-y-2 mb-4 border-b border-b-black/10 pb-2">
              <div className="flex items-center gap-2 text-gray-700">
                <Users className="w-5 h-5" />
                <span className="text-sm">
                  {adults} {t("adults")}, {children} {t("children")}
                </span>
              </div>

              {room_size > 0 && (
                <div className="flex items-center gap-2 text-gray-700">
                  <Scan className="w-5 h-5" />
                  <span className="text-sm">
                    {room_size} {t("sqm")}
                  </span>
                </div>
              )}
            </div>

            {/* Amenities */}
            <div className="space-y-2 mb-4">
              {amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  {amenity.available ? (
                    <Check className="w-5 h-5 text-green-600 border rounded-full" />
                  ) : (
                    <X className="w-5 h-5 text-gray-500 border rounded-full" />
                  )}
                  <span
                    className={
                      amenity.available ? "text-gray-900" : "text-gray-500"
                    }
                  >
                    {amenity.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Room Cost Section */}
            <div className="border-t border-gray-200 pt-3">
              <div className="">
                <div className="flex justify-between items-baseline gap-2 flex-wrap">
                  <p className="text-sm text-gray-600 mb-2">
                    {t("room_cost_per_night", { nights: "1" })}
                  </p>
                  <div className="flex gap-2 items-center">
                    <span className="text-xl font-bold text-blue-400">
                      IQD {pricePerNight.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-600">
                      {t("iqd_per_night")}
                    </span>
                  </div>
                </div>

                {/* Add/Remove Counter */}
                <div className="flex items-center gap-2 justify-end mt-2">
                  {roomCount > 0 ? (
                    <>
                      <Button
                        variant="ghost"
                        onClick={handleIncrement}
                        className="py-2 px-2 w-auto rounded-md h-auto bg-blue-200 hover:bg-blue-300 text-blue-700 flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                      <div className="text-lg font-semibold text-gray-900 min-w-8 text-center">
                        {roomCount}
                      </div>
                      <Button
                        variant="ghost"
                        onClick={handleDecrement}
                        className="py-2 px-2 w-auto rounded-md h-auto bg-blue-200 hover:bg-blue-300 text-blue-700 flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="ghost"
                      onClick={handleIncrement}
                      className="py-2 px-2 w-auto rounded-md h-auto bg-blue-200 hover:bg-blue-300 text-blue-700 flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
