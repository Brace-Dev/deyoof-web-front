import React from "react";
import HotelInfo from "./hotel-info";
import HotelRoom from "./hotel-room";
import { useTranslations } from "next-intl";

// Sample room data
export const sampleRooms = [
  {
    id: "p240",
    title: "غرفة قياسية نزاهية مطلع على المدينة",
    adults: 2,
    children: 1,
    beds: 2,
    cribBed: 1,
    amenities: [
      { name: "free_breakfast", available: true },
      { name: "non_refundable", available: false },
      { name: "free_wifi", available: true },
    ],
    pricePerNight: 320000,
    image: "/imgs/hotel.png",
  },
  {
    id: "p241",
    title: "غرفة ديلوكس مطلع على البحر",
    adults: 3,
    children: 2,
    beds: 3,
    cribBed: 1,
    amenities: [
      { name: "free_breakfast", available: true },
      { name: "non_refundable", available: true },
      { name: "free_wifi", available: true },
    ],
    pricePerNight: 450000,
    image: "/imgs/hotel.png",
  },
  {
    id: "p242",
    title: "جناح عائلي فاخر",
    adults: 4,
    children: 2,
    beds: 4,
    cribBed: 2,
    amenities: [
      { name: "free_breakfast", available: true },
      { name: "non_refundable", available: false },
      { name: "free_wifi", available: true },
    ],
    pricePerNight: 580000,
    image: "/imgs/hotel.png",
  },
];

export default function HotelComponent() {
  const t = useTranslations();
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-4">
        <div className="lg:col-span-1 order-last lg:order-first">
          <HotelInfo />
        </div>
        <div className="md:block hidden bg-white rounded-md shadow lg:col-span-3 space-y-4">
          <div className="border-b border-b-black/20 pb-2 p-4">
            <h3 className="text-lg font-bold">{t("index.available_rooms")}</h3>
          </div>
          <div className="p-4 space-y-4">
            {sampleRooms.map((room) => (
              <HotelRoom key={room.id} {...room} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
