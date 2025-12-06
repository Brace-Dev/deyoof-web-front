"use client";
import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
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
import { sampleRooms } from ".";

// Dummy hotel data
const hotelData = {
  images: [
    "/imgs/hotel.png",
    "/imgs/hotel.png",
    "/imgs/hotel.png",
    "/imgs/hotel.png",
  ],
  name: "روناتا رويال نايل",
  location: "شارع 62، المتنزه، مدينة 609 منطقة الحرق، بغداد",
  rating: 4,
  description: `روناتا رويال نايل فندق و منتجع سياحي على مطلع على المدينة يقع في شارع 62، المتنزه، مدينة 609 منطقة الحرق، بعداد، محافظة بغداد، العراق. يتميز الفندق بموقع استراتيجي وإطلالات رائعة ومرافق حديثة ومتطورة. نهر دجلة وأماكن ترفيهية أخرى معظم الإطلالات على نهر دجلة وملعب الغولف. يتميز الفندق بغرف فاخرة مجهزة بأحدث وسائل الراحة والتقنية، ويقدم مجموعة متنوعة من خدمات الضيافة الفاخرة بما في ذلك 3 من مطاعم على مستوى عالمي، سبا وصالون تجميل، ومرافق للياقة البدنية. كما يوفر الفندق خدمات فعاليات وحفلات كاملة مع قاعات اجتماعات وندوات مجهزة بأحدث التقنيات.`,
  scoreRating: 8.6,
  ratingLabel: "ممتاز",
  reviewCount: 196,
  statistics: {
    tripAdvisor: { label: "ترب ادفايزر", score: 7 },
    cleanliness: { label: "النظافة", score: 163 },
    roomRating: { label: "تقييم الغرف", score: 196 },
  },
  reviews: [
    {
      id: 1,
      reviewer: "أحمد محمد",
      date: "24 Oct 2024",
      rating: 5,
      comment:
        "تجربة رائعة جداً، الفندق نظيف والخدمة ممتازة. الموقع مثالي والإطلالة خيالية على نهر دجلة.",
    },
    {
      id: 2,
      reviewer: "سارة علي",
      date: "20 Oct 2024",
      rating: 4,
      comment:
        "فندق جميل ومريح، الغرف واسعة ونظيفة. الإفطار متنوع وشهي. أنصح بالإقامة فيه.",
    },
  ],
};

export default function HotelInfo() {
  const t = useTranslations("index");
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  // Reviews carousel state
  const [reviewsEmbla, setReviewsEmbla] = useState<EmblaCarouselType | null>(
    null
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
    [embla]
  );

  // Connect dots → reviews carousel
  const onReviewsDotClick = useCallback(
    (index: number) => {
      if (reviewsEmbla) reviewsEmbla.scrollTo(index);
    },
    [reviewsEmbla]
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
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div className="bg-white rounded-md shadow-md p-4 space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Image
            className="w-10"
            src={"/imgs/hotel-logo.png"}
            alt=""
            height={50}
            width={50}
          />
          <div>
            <h2>{hotelData.name}</h2>
            <p className="text-xs">{hotelData.location}</p>
          </div>
        </div>
        <div className="items-center gap-2 bg-yellow-200 rounded-full inline-flex text-xs px-2 py-1">
          <span className="text-xs text-gray-600">
            {hotelData.rating} {t("starts")}
          </span>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                className={`w-3 h-3 ${
                  index < hotelData.rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-gray-200 text-gray-200"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Image Carousel */}
      <div className=" ">
        <Carousel
          dir={dir}
          className="relative w-full"
          setApi={(api) => setEmbla(api ?? null)}
        >
          <CarouselContent>
            {hotelData.images.map((img, idx) => (
              <CarouselItem key={idx}>
                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                  <Image
                    src={img}
                    alt={`Hotel image ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="absolute bottom-0 end-[50%] -translate-x-1/2">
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
      <div className="space-y-3">
        <h3 className="text-base font-bold text-gray-900">
          {t("hotel_description")}
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed line-clamp-6">
          {hotelData.description}
        </p>
        <Button
          variant="ghost"
          onClick={() => setIsDetailsDialogOpen(true)}
          className="text-blue-600 hover:text-blue-700 p-0 h-auto font-semibold text-sm flex items-center gap-1"
        >
          {t("view_details")}
          <ChevronLeft className="w-4 h-4" />
        </Button>
      </div>

      {/* Rating Score Card */}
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
            <div className="text-2xl font-bold">{hotelData.scoreRating}</div>
          </div>
          <div className="flex-1">
            <p className="text-lg font-bold text-gray-900 flex gap-2 items-center">
              <ThumbsUp className="bg-blue-600 p-1 rounded-full fill-white" />
              <span>{hotelData.ratingLabel}</span>
            </p>
            <p className="text-sm text-gray-600">
              {hotelData.reviewCount} {t("reviews")}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 pb-3 border-b border-gray-200">
          <span className="text-sm text-gray-700 border rounded-full px-3 py-1">
            {t("trip_advisor")}
          </span>
          <span className="text-sm text-gray-700 border rounded-full px-3 py-1">
            {t("cleanliness")}
          </span>
          <span className="text-sm text-gray-700 border rounded-full px-3 py-1">
            {t("room_rating")}
          </span>
        </div>
      </div>

      {/* Latest Reviews Section */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-gray-900">
          {t("latest_reviews")} ({hotelData.reviews.length})
        </h3>
        <Carousel
          dir={dir}
          className="relative w-full"
          setApi={(api) => setReviewsEmbla(api ?? null)}
        >
          <CarouselContent>
            {hotelData.reviews.map((review) => (
              <CarouselItem key={review.id}>
                <div className="border w-full border-gray-200 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">
                      {review.reviewer}
                    </span>
                    <span className="text-xs text-gray-500">{review.date}</span>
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
                    {review.comment}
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

      {/* amenities*/}
      <div className="space-y-3">
        <div className="flex gap-2 items-center justify-between">
          <h2 className="font-bold">{t("amenities")}</h2>
          <Button
            onClick={() => setIsAmenitiesDialogOpen(true)}
            className="p-0 h-auto px-0! w-auto hover:bg-transparent bg-transparent hover:text-blue-600 text-blue-600"
          >
            {t("show_all")}
            <ChevronRight className="rtl:rotate-180" />
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-gray-200">
          <span className="text-sm text-gray-700 border rounded-full px-4 py-1">
            {t("24hours_reception")}
          </span>
          <span className="text-sm text-gray-700 border rounded-full px-4 py-1">
            {t("restraunt")}
          </span>
          <span className="text-sm text-gray-700 border rounded-full px-4 py-1">
            {t("wifi")}
          </span>
          <span className="text-sm text-gray-700 border rounded-full px-4 py-1">
            {t("pool")}
          </span>
        </div>
      </div>

      {/* message hotel */}

      <div className="space-y-3">
        <Button
          variant={"outline"}
          className="w-full py-3 h-auto border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50"
        >
          <MessageCircleMore />
          {t("messaga_hotel")}
        </Button>
      </div>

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
            <div className="font-bold">{t("before_clock")} 11:00</div>
          </div>
          <div className="flex justify-between items-center gap-2 text-sm">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="size-4" />
              <span>{t("time_leave")}</span>
            </div>
            <div className="font-bold">{t("after_clock")} 11:00</div>
          </div>
        </div>
      </div>

      {/* Details Dialog */}
      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("hotel_description")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              {hotelData.description}
            </p>
            <div className="space-y-2">
              <h3 className="font-semibold text-base">{t("location")}</h3>
              <p className="text-sm text-gray-600">{hotelData.location}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reviews Dialog */}
      <Dialog open={isReviewsDialogOpen} onOpenChange={setIsReviewsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {t("latest_reviews")} ({hotelData.reviews.length})
            </DialogTitle>
            <DialogDescription>
              {t("reviews_ratings")} - {hotelData.scoreRating}/10
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {hotelData.reviews.map((review) => (
              <div
                key={review.id}
                className="border border-gray-200 rounded-lg p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">
                    {review.reviewer}
                  </span>
                  <span className="text-xs text-gray-500">{review.date}</span>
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
                  {review.comment}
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
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("amenities")}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm font-medium">
                {t("24hours_reception")}
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xl">🍽️</span>
              </div>
              <span className="text-sm font-medium">{t("restraunt")}</span>
            </div>
            <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xl">📶</span>
              </div>
              <span className="text-sm font-medium">{t("wifi")}</span>
            </div>
            <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xl">🏊</span>
              </div>
              <span className="text-sm font-medium">{t("pool")}</span>
            </div>
            <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xl">🏋️</span>
              </div>
              <span className="text-sm font-medium">{t("fitness_center")}</span>
            </div>
            <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xl">🅿️</span>
              </div>
              <span className="text-sm font-medium">{t("parking")}</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Sheet>
        <SheetTrigger className="md:hidden text-gray-800 relative w-full">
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
              {sampleRooms.map((room) => (
                <HotelRoom key={room.id} {...room} />
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
