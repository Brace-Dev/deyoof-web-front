"use client";

import { useTranslations } from "next-intl";
import { DataTable } from "./table";
import { getColumns, Booking } from "./table/columns";

export default function MyBookings() {
  const t = useTranslations();
  const columns = getColumns(t);

  // Sample data - replace with actual API data
  const bookings: Booking[] = [
    {
      id: "1",
      bookingType: "غرفة سوبريور جوينر 1 ( X1 )",
      hotelName: "فندق فينا الرياض",
      travelerName: "Karim Mostafa",
      bookingReference: "#FDUIH16",
      amount: 300000.0,
      currency: "IQD",
      date: "27 Aug 2026",
      time: "6:18 PM",
      status: "pending",
    },
    {
      id: "2",
      bookingType: "غرفة سوبريور جوينر 1 ( X1 )",
      hotelName: "فندق فينا الرياض",
      travelerName: "Omar Khaled",
      bookingReference: "#FDUIH16",
      amount: 300000.0,
      currency: "IQD",
      date: "27 Aug 2026",
      time: "6:18 PM",
      status: "accepted",
    },
    {
      id: "3",
      bookingType: "غرفة سوبريور جوينر 1 ( X1 )",
      hotelName: "فندق فينا الرياض",
      travelerName: "Haitham Badran",
      bookingReference: "#FDUIH16",
      amount: 300000.0,
      currency: "IQD",
      date: "27 Aug 2026",
      time: "12:18 PM",
      status: "accepted",
    },
  ];

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="md:text-2xl text-lg font-bold">
          {t("index.my_bookings")}
        </h2>
      </div>
      <div className="grid grid-cols-1">
        <DataTable columns={columns} data={bookings} />
      </div>
    </>
  );
}
