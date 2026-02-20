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
  dateFrom?: string; // Add optional date props
  dateTo?: string;
}

const DEFAULT_IMAGE = "/imgs/hotel.png";
const DEFAULT_LOGO = "/imgs/hotel-logo.png";

export default function HotelCard({ hotel, dateFrom, dateTo }: HotelCardProps) {
  // const [isFavorite, setIsFavorite] = useState(false);
  const t = useTranslations();
  // Construct the query string for navigation
  const queryParams = new URLSearchParams();
  if (dateFrom) queryParams.set("date_from", dateFrom);
  if (dateTo) queryParams.set("date_to", dateTo);

  // Handle false values for optional fields
  const imageUrl = hotel.image_url || hotel.cover_image_url || DEFAULT_IMAGE;
  const logoUrl = hotel.logo_url || DEFAULT_LOGO;
  const rating = hotel.rating ? parseInt(hotel.rating, 10) : 0;
  const location = hotel.address
    ? `${hotel.address}, ${hotel.city}, ${hotel.country}`
    : `${hotel.city}, ${hotel.country}`;

  const queryString = queryParams.toString();
  const hotelHref = `/hotel/${hotel.id}${queryString ? `?${queryString}` : ""}`;
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      <div className="flex lg:flex-row flex-col gap-4 p-4">
        <div className="relative sm:min-w-64 min-h-44 h-full max-h-44 shrink-0 rounded-xl overflow-hidden">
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

        <div className="flex-1 min-h-44 flex flex-col gap-2 justify-between py-1 h-full">
          <div className="space-y-2">
            <div className="flex flex-wrap justify-between items-center">
              <div className="flex gap-2 items-center">
                <Image
                  src={typeof logoUrl === "string" ? logoUrl : DEFAULT_LOGO}
                  alt="logo"
                  width={1000}
                  height={1000}
                  loading="lazy"
                  className="w-8 h-8"
                />
                <div className="flex flex-col">
                  <h3 className="text-md font-bold text-gray-900 flex items-center">
                    {hotel.name}{" "}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {location}
                  </p>
                </div>
              </div>
              <div className="overflow-hidden bg-linear-to-l from-primary to-blue-800 hover:from-primary hover:to-blue-800 rounded-full p-px shadow-md hover:shadow-lg transition-all">
                <Link
                  href={hotelHref} // Use the dynamic href here
                  className="bg-green-50 block text-sm text-blue-700 font-semibold px-4 py-1 rounded-full w-full h-full hover:bg-gray-50 transition-colors hover:shadow-none"
                >
                  {t("index.show_rooms")}
                </Link>
              </div>
            </div>
          </div>
          {/* Rating */}
          <div className="flex items-center gap-2  bg-yellow-50 rounded-full w-fit px-4 py-1">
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

          {hotel.available_rooms > 0 && (
            <div className="block bg-gray-100 rounded-full w-full">
              <span className="text-gray-700 text-sm font-semibold px-3 py-1 rounded-md">
                {hotel.available_rooms} {t("index.rooms_available")}
              </span>
            </div>
          )}
          <div className="flex flex-wrap sm:justify-end gap-4 items-end h-full">
            <div className="flex items-center gap-2 mt-auto">
              <span className="text-md font-bold text-gray-900">
                {hotel.currency}{" "}
                {/* Use estimated_total_price which the API provides if dates are set */}
                {hotel?.estimated_total_price
                  ? hotel?.estimated_total_price?.toLocaleString()
                  : hotel?.base_price.toLocaleString()}
              </span>
              <span className="text-sm text-gray-600">
                {hotel?.nights
                  ? ` / ${hotel.nights} ${t("index.nights")}`
                  : ` / ${t("index.per_night")}`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
