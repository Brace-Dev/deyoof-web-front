"use client";
import { useState, useEffect, useCallback } from "react";
// import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  ThumbsUp,
  MessageCircleMore,
  Clock,
} from "lucide-react";
import { Button } from "../ui/button";
import type { EmblaCarouselType } from "embla-carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { CarouselDots } from "../ui/carousel-dots";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../ui/dialog";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import HotelRoom from "./hotel-room";
import type { HotelDetails, RoomInfo } from "@/types/hotel";
import Image from "next/image";

// Helper function to format time from decimal hours (e.g., 13.016666 = 13:01)
function formatTime(decimalTime: number): string {
  const hours = Math.floor(decimalTime);
  const minutes = Math.round((decimalTime % 1) * 60);
  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
}

function formatReviewDate(isoDate: string, locale: string): string {
  return new Date(isoDate).toLocaleDateString(
    locale === "ar" ? "ar-EG" : "en-US",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );
}

interface HotelInfoProp {
  hotelId: number;
  hotelName: string;
  hotelLogo: string;
  checkInTime:number;
  checkOutTime:number
}

interface HotelInfoProps {
  hotel: HotelDetails | null;
  rooms: RoomInfo[];
  hotelInfo?: HotelInfoProp | null;
}

export default function HotelInfo({ hotel, rooms, hotelInfo }: HotelInfoProps) {
  // Derive display values from hotel data
  const hotelImages =
    hotel?.images?.map((img) => img.url) ||
    (hotel?.cover_image_url ? [hotel.cover_image_url] : ["/imgs/hotel.png"]);
  const hotelName = hotel?.name || "";
  const hotelLocation = hotel
    ? [hotel.address, hotel.city, hotel.country].filter(Boolean).join("، ")
    : "";
  const hotelRating = hotel?.rating ? parseInt(hotel.rating, 10) : 0;
  const hotelDescription = hotel?.description ? hotel.description : "";
  const hotelFacilities = hotel?.facilities || [];
  const checkInTime = hotel ? formatTime(hotel.check_in_time) : "14:00";
  const checkOutTime = hotel ? formatTime(hotel.check_out_time) : "12:00";

  const t = useTranslations("index");

  // Reviews data from API
  const reviews = hotel?.reviews ?? [];
  const reviewCount = reviews.length;
  const avgRating =
    reviewCount > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
      : 0;
  const scoreRating = Math.round(avgRating * 2 * 10) / 10; // scale 1-5 → 2-10
  const ratingLabel =
    scoreRating >= 8
      ? t("excellent_rating")
      : scoreRating >= 6
        ? t("very_good_rating")
        : scoreRating >= 4
          ? t("good_rating")
          : t("acceptable_rating");
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  // Reviews carousel state
  const [reviewsEmbla, setReviewsEmbla] = useState<EmblaCarouselType | null>(
    null,
  );
  const [reviewsSelectedIndex, setReviewsSelectedIndex] = useState(0);
  const [reviewsScrollSnaps, setReviewsScrollSnaps] = useState<number[]>([]);

  // Dialog states
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [isReviewsDialogOpen, setIsReviewsDialogOpen] = useState(false);
  const [isAmenitiesDialogOpen, setIsAmenitiesDialogOpen] = useState(false);

  // Connect dots → carousel
  const onDotClick = useCallback(
    (index: number) => {
      if (embla) embla.scrollTo(index);
    },
    [embla],
  );

  // Connect dots → reviews carousel
  const onReviewsDotClick = useCallback(
    (index: number) => {
      if (reviewsEmbla) reviewsEmbla.scrollTo(index);
    },
    [reviewsEmbla],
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

  // Sync reviews carousel
  useEffect(() => {
    if (!reviewsEmbla) return;

    const updateSlides = () => {
      setReviewsSelectedIndex(reviewsEmbla.selectedScrollSnap());
      setReviewsScrollSnaps(reviewsEmbla.scrollSnapList());
    };

    reviewsEmbla.on("select", updateSlides);
    updateSlides();

    return () => {
      reviewsEmbla.off("select", updateSlides);
    };
  }, [reviewsEmbla]);

  const locale = useLocale();
  // const dir = locale === "ar" ? "rtl" : "ltr";

  if (!hotel?.logo_url) {
    return;
  }
  return (
    <div className="bg-white rounded-md shadow-md p-4 space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Image
            key={hotel.logo_url}
            src={hotel.logo_url.replace("http://", "https://")}
            alt=""
            width={50}
            height={50}
            className="w-10 h-10 aspect-square"
            loading="eager"
            unoptimized
            onLoad={() => console.log("Logo Loaded")} // Use onLoad instead of onLoadingComplete
          />
          <div>
            <h2>{hotelName}</h2>
            <p className="text-xs">{hotelLocation}</p>
          </div>
        </div>
        {hotelRating > 0 && (
          <div className="items-center gap-2 bg-yellow-200 rounded-full inline-flex text-xs px-2 py-1">
            <span className="text-xs text-gray-600">
              {hotelRating} {t("starts")}
            </span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  className={`w-3 h-3 ${
                    index < hotelRating
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Image Carousel */}
      <div className=" ">
        <Carousel
          dir="ltr"
          className="relative w-full"
          setApi={(api) => setEmbla(api ?? null)}
        >
          <CarouselContent>
            {hotelImages.map((img, idx) => (
              <CarouselItem key={idx}>
                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                  <Image
                    key={img}
                    src={img.replace("http://", "https://")}
                    alt={`Hotel image ${idx + 1}`}
                    fill
                    className="object-cover"
                    loading="lazy"
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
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
        {/* Carousel Dots */}
      </div>

      {/* Description Section */}
      {hotelDescription && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-gray-900">
            {t("hotel_description")}
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed line-clamp-6">
            {hotelDescription}
          </p>
          <Button
            variant="ghost"
            onClick={() => setIsDetailsDialogOpen(true)}
            className="text-blue-600 hover:text-blue-700 p-0 h-auto font-semibold text-sm flex items-center gap-1"
          >
            {t("view_details")}
            <ChevronLeft className="w-4 h-4 rotate-180 rtl:rotate-0" />
          </Button>
        </div>
      )}

      {/* Rating Score Card & Latest Reviews - hidden when no reviews */}
      {reviews.length > 0 && (
        <>
          <div className="space-y-3">
            <div className="flex gap-2 items-center justify-between">
              <h2 className="font-bold">{t("reviews_ratings")}</h2>
              <Button
                onClick={() => setIsReviewsDialogOpen(true)}
                className="p-0 h-auto px-0! w-auto hover:bg-transparent bg-transparent hover:text-blue-600 text-blue-600"
              >
                {t("show_all")}
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-blue-600 rounded-lg px-4 py-2 text-center">
                <div className="text-2xl font-bold">{scoreRating}</div>
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold text-gray-900 flex gap-2 items-center">
                  <ThumbsUp className="bg-blue-600 p-1 rounded-full fill-white" />
                  <span>{ratingLabel}</span>
                </p>
                <p className="text-sm text-gray-600">
                  {reviewCount} {t("reviews")}
                </p>
              </div>
            </div>
            {/* <div className="flex items-center gap-2 pb-3 border-b border-gray-200">
          <span className="text-sm text-gray-700 border rounded-full px-3 py-1">
            {t("trip_advisor")}
          </span>
          <span className="text-sm text-gray-700 border rounded-full px-3 py-1">
            {t("cleanliness")}
          </span>
          <span className="text-sm text-gray-700 border rounded-full px-3 py-1">
            {t("room_rating")}
          </span>
        </div> */}
          </div>

          {/* Latest Reviews Section */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-gray-900">
              {t("latest_reviews")} ({reviews.length})
            </h3>
            <Carousel
              dir="ltr"
              className="relative w-full"
              setApi={(api) => setReviewsEmbla(api ?? null)}
            >
              <CarouselContent>
                {reviews.map((review) => (
                  <CarouselItem key={review.id}>
                    <div className="border w-full border-gray-200 rounded-lg p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-900">
                          {review.customer_name}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatReviewDate(review.create_date, locale)}
                        </span>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, index) => (
                          <Star
                            key={index}
                            className={`w-3 h-3 ${
                              index < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-gray-200 text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {review.content}
                      </p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-2">
                <CarouselDots
                  scrollSnaps={reviewsScrollSnaps}
                  selectedIndex={reviewsSelectedIndex}
                  onDotClick={onReviewsDotClick}
                />
              </div>
            </Carousel>
          </div>
        </>
      )}

      {/* amenities*/}
      {hotelFacilities.length > 0 && (
        <div className="space-y-3">
          <div className="flex gap-2 items-center justify-between">
            <h2 className="font-bold">{t("amenities")}</h2>
            {hotelFacilities.length > 4 && (
              <Button
                onClick={() => setIsAmenitiesDialogOpen(true)}
                className="p-0 h-auto px-0! w-auto hover:bg-transparent bg-transparent hover:text-blue-600 text-blue-600"
              >
                {t("show_all")}
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-gray-200">
            {hotelFacilities.slice(0, 4).map((facility) => (
              <span
                key={facility.id}
                className="text-sm text-gray-700 border rounded-full px-4 py-1"
              >
                {facility.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* message hotel */}
      {hotel?.phone && (
        <div className="space-y-3">
          <a
            href={`https://wa.me/${hotel.phone.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant={"outline"}
              className="w-full py-3 h-auto border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50"
            >
              <MessageCircleMore />
              {t("message_hotel")}
            </Button>
          </a>
        </div>
      )}

      {/* arrival time */}
      <div className="space-y-3">
        <div className="flex gap-2 items-center justify-between">
          <h2 className="font-bold">{t("time_arrive_leave_title")}</h2>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center gap-2 text-sm">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="size-4" />
              <span>{t("time_arrival")}</span>
            </div>
            <div className="font-bold">
              {t("after_clock")} {checkInTime}
            </div>
          </div>
          <div className="flex justify-between items-center gap-2 text-sm">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="size-4" />
              <span>{t("time_leave")}</span>
            </div>
            <div className="font-bold">
              {t("before_clock")} {checkOutTime}
            </div>
          </div>
        </div>
      </div>

      {/* Details Dialog */}
      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="md:max-w-5xl py-18 max-h-[80vh] overflow-y-auto">
          <DialogHeader className="rtl:text-start">
            <DialogTitle>{t("hotel_description")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              {hotelDescription}
            </p>
            <div className="space-y-2">
              <h3 className="font-semibold text-base">{t("location")}</h3>
              <p className="text-sm text-gray-600">{hotelLocation}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reviews Dialog */}
      <Dialog open={isReviewsDialogOpen} onOpenChange={setIsReviewsDialogOpen}>
        <DialogContent className="md:max-w-5xl py-18 max-h-[80vh] overflow-y-auto">
          <DialogHeader className="rtl:text-start">
            <DialogTitle>
              {t("latest_reviews")} ({reviews.length})
            </DialogTitle>
            <DialogDescription>
              {t("reviews_ratings")} - {scoreRating}/10
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="border border-gray-200 rounded-lg p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">
                    {review.customer_name}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatReviewDate(review.create_date, locale)}
                  </span>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className={`w-4 h-4 ${
                        index < review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {review.content}
                </p>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Amenities Dialog */}
      <Dialog
        open={isAmenitiesDialogOpen}
        onOpenChange={setIsAmenitiesDialogOpen}
      >
        <DialogContent className="md:max-w-5xl py-18 max-h-[80vh] overflow-y-auto">
          <DialogHeader className="rtl:text-start">
            <DialogTitle>{t("amenities")}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hotelFacilities.map((facility) => (
              <div
                key={facility.id}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-sm font-medium">{facility.name}</span>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Sheet>
        <SheetTrigger
          asChild
          className="md:hidden text-gray-800 relative w-full"
        >
          <Button className="bg-blue-800 hover:bg-blue-900 w-full ">
            {t("show_rooms")}
          </Button>
        </SheetTrigger>
        <SheetContent className="py-10 bg-white w-full! max-w-none min-w-none min-w-screen h-full overflow-y-auto">
          <div className="space-y-4">
            <div className="border-b border-b-black/20 pb-2 p-4">
              <h3 className="text-lg font-bold">{t("available_rooms")}</h3>
            </div>
            <div className="p-4 space-y-4 grid gap-4 sm:grid-cols-2">
              {rooms.map((room) => (
                <HotelRoom key={room.id} {...room} hotelInfo={hotelInfo} />
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
