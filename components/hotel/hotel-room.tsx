"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Heart, Users, Bed, Check, X, Plus, Minus } from "lucide-react";
import { Button } from "../ui/button";
import { useCart } from "../cart/cart-context";

interface Amenity {
  name: string;
  available: boolean;
}

interface HotelRoomProps {
  id: string;
  title: string;
  adults: number;
  children: number;
  beds: number;
  cribBed: number;
  amenities: Amenity[];
  pricePerNight: number;
  image: string;
}

export default function HotelRoom({
  id,
  title,
  adults,
  children,
  beds,
  cribBed,
  amenities,
  pricePerNight,
  image,
}: HotelRoomProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const { items, addRoom, updateQuantity } = useCart();
  const t = useTranslations("index");

  // Get current quantity from cart
  const cartItem = items.find((item) => item.id === id);
  const roomCount = cartItem?.quantity || 0;

  const handleIncrement = () => {
    if (roomCount === 0) {
      addRoom({
        id,
        title,
        pricePerNight,
        image,
        adults,
        children,
        beds,
      });
    } else {
      updateQuantity(id, roomCount + 1);
    }
  };

  const handleDecrement = () => {
    if (roomCount > 0) {
      updateQuantity(id, roomCount - 1);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="flex lg:flex-row flex-col gap-4 p-4">
        {/* Room Image - Right Side */}
        <div className="relative sm:min-w-64 min-h-52 h-full shrink-0 rounded-xl overflow-hidden">
          <Image src={image} alt={title} fill className="object-cover" />
          <Button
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
          </Button>
        </div>

        {/* Room Details - Left Side */}
        <div className="flex-1 flex flex-col justify-between">
          {/* Title and ID */}
          <div>
            <div className="flex flex-col justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              <span className="text-sm font-normal text-gray-500 mr-2">
                {id}
              </span>
            </div>

            {/* Guest Information */}
            <div className="space-y-2 mb-4 border-b border-b-black/10 pb-2">
              <div className="flex items-center gap-2 text-gray-700">
                <Users className="w-5 h-5" />
                <span className="text-sm">
                  {adults} {t("adults")}, {children} {t("children")}
                </span>
              </div>

              <div className="flex items-center gap-2 text-gray-700">
                <Bed className="w-5 h-5" />
                <span className="text-sm">
                  {beds} {t("bed")}, {cribBed} {t("crib_bed")}
                </span>
              </div>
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
                    {t(amenity.name)}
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
                      IQD {pricePerNight.toLocaleString()}.00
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
