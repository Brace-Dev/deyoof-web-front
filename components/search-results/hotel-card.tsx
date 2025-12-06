"use client";
import Image from "next/image";
import { Heart, Star } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";

interface HotelCardProps {
  id?: string;
  name?: string;
  location?: string;
  rating?: number;
  originalPrice?: number;
  discountedPrice?: number;
  discount?: number;
  image?: string;
  category?: string;
}

export default function HotelCard({
  name = "روناتا رويال نايل",
  location = "شارع 62 ، المتنزه، مدينة 609 منطقة الحرق، بعداد، محافظة بغداد، العراق",
  rating = 5,
  originalPrice = 420000,
  discountedPrice = 320000,
  discount = 50,
  image = "/imgs/hotel.png",
  category = "فندق و منتجع سياسي",
}: HotelCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const t = useTranslations();
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      <div className="flex lg:flex-row flex-col gap-4 p-4">
        <div className="relative sm:min-w-64 min-h-52 h-full shrink-0 rounded-xl overflow-hidden">
          <Image src={image} alt={name} fill className="object-cover" />
          <Button
            variant={"ghost"}
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-3 start-3 w-4 h-4 bg-transparent hover:bg-transparent rounded-full flex items-center justify-center text-white"
            aria-label="Add to favorites"
          >
            <Heart
              className={`size-6 ${
                isFavorite ? "fill-red-500 text-red-500" : "text-white"
              }`}
            />
          </Button>
        </div>

        <div className="flex-1 flexflex-col gap-2 justify-between py-1">
          <div className="space-y-2">
            <div className="flex flex-wrap justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Image
                    src={"/imgs/hotel-logo.png"}
                    alt="logo"
                    width={1000}
                    height={1000}
                    className="w-6 h-6"
                  />
                  <span>{name}</span>
                </h3>

                <div className="flex items-start gap-2 mb-3">
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {location}
                  </p>
                </div>
              </div>
              <div className="overflow-hidden bg-linear-to-l from-primary to-blue-800 hover:from-primary hover:to-blue-800 rounded-full p-0.5 shadow-md hover:shadow-lg transition-all">
                <Link
                  href={"/hotel/hotel-1"}
                  className="bg-green-100 block text-xs text-blue-700 font-semibold px-6 py-2 rounded-full w-full h-full hover:bg-gray-50 transition-colors hover:shadow-none"
                >
                  {t("index.show_rooms")}
                </Link>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-2 bg-yellow-50 rounded-full w-fit px-4 py-1">
              <span className="text-sm text-gray-700">
                {category} - {rating} {t("index.stars")}
              </span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className={`w-3 h-3 ${
                      index < rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "fill-gray-200 text-gray-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {discount && (
            <div className="block bg-gray-200 rounded-full">
              <span className="text-gray-700 text-sm font-semibold px-3 py-1 rounded-md">
                {t("index.discount")} {discount} {t("index.dolar")}
              </span>
            </div>
          )}
          <div className="flex flex-wrap sm:justify-end gap-4 items-center">
            {originalPrice && originalPrice > discountedPrice && (
              <div className="flex items-center gap-2">
                <span className="text-md text-gray-400 line-through">
                  IQD {originalPrice.toLocaleString()}.00
                </span>
                <span className="text-xs text-gray-500">
                  {t("index.instead_of")}
                </span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <span className="text-md font-bold text-gray-900">
                IQD {discountedPrice.toLocaleString()}.00
              </span>
              <span className="text-sm text-gray-600">
                {t("index.per_night")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
