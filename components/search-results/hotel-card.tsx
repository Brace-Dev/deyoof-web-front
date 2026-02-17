import Image from "next/image";
import {
  // Heart,
  Star,
} from "lucide-react";
// import { Button } from "../ui/button";
// import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import type { Hotel } from "@/types/hotel";

interface HotelCardProps {
  hotel: Hotel;
}

const DEFAULT_IMAGE = "/imgs/hotel.png";
const DEFAULT_LOGO = "/imgs/hotel-logo.png";

export default function HotelCard({ hotel }: HotelCardProps) {
  // const [isFavorite, setIsFavorite] = useState(false);
  const t = useTranslations();

  // Handle false values for optional fields
  const imageUrl = hotel.image_url || hotel.cover_image_url || DEFAULT_IMAGE;
  const logoUrl = hotel.logo_url || DEFAULT_LOGO;
  const rating = hotel.rating ? parseInt(hotel.rating, 10) : 0;
  const location = hotel.address
    ? `${hotel.address}, ${hotel.city}, ${hotel.country}`
    : `${hotel.city}, ${hotel.country}`;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      <div className="flex lg:flex-row flex-col gap-4 p-4">
        <div className="relative sm:min-w-64 min-h-52 h-full shrink-0 rounded-xl overflow-hidden">
          <Image
            src={typeof imageUrl === "string" ? imageUrl : DEFAULT_IMAGE}
            alt={hotel.name}
            fill
            className="object-cover"
            loading="lazy"
          />
          {/* <Button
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
          </Button> */}
        </div>

        <div className="flex-1 flexflex-col gap-2 justify-between py-1">
          <div className="space-y-2">
            <div className="flex flex-wrap justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Image
                    src={typeof logoUrl === "string" ? logoUrl : DEFAULT_LOGO}
                    alt="logo"
                    width={1000}
                    height={1000}
                    loading="lazy"
                    className="w-6 h-6"
                  />
                  <span>{hotel.name}</span>
                </h3>

                <div className="flex items-start gap-2 mb-3">
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {location}
                  </p>
                </div>
              </div>
              <div className="overflow-hidden bg-linear-to-l from-primary to-blue-800 hover:from-primary hover:to-blue-800 rounded-full p-0.5 shadow-md hover:shadow-lg transition-all">
                <Link
                  href={`/hotel/${hotel.id}`}
                  className="bg-green-100 block text-xs text-blue-700 font-semibold px-6 py-2 rounded-full w-full h-full hover:bg-gray-50 transition-colors hover:shadow-none"
                >
                  {t("index.show_rooms")}
                </Link>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-2 bg-yellow-50 rounded-full w-fit px-4 py-1">
              <span className="text-sm text-gray-700">
                {rating} {t("index.stars")}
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

          {hotel.available_rooms > 0 && (
            <div className="block bg-gray-200 rounded-full w-fit">
              <span className="text-gray-700 text-sm font-semibold px-3 py-1 rounded-md">
                {hotel.available_rooms} {t("index.rooms_available")}
              </span>
            </div>
          )}
          <div className="flex flex-wrap sm:justify-end gap-4 items-center mt-2">
            <div className="flex items-center gap-2">
              <span className="text-md font-bold text-gray-900">
                {hotel.currency} {hotel.estimated_total_price.toLocaleString()}
                .00
              </span>
              <span className="text-sm text-gray-600">
                {hotel.nights} {t("index.nights")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
