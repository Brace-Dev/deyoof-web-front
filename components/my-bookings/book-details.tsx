import { useTranslations } from "next-intl";
import GuestInfoDisplay from "./guest-info-display";
import BookingSummary from "../booking/booking-summary";
import { Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

type BookingStatus = "onrequest" | "accepted";

export default function BookDetails() {
  const t = useTranslations();

  // Mock data - replace with actual booking data from API/props
  const bookingStatus: BookingStatus = "accepted"; // Change to "onrequest" to test different view

  const guestData = {
    firstName: "أحمد",
    familyName: "عثمان",
    phoneNumber: "+456 6582 58520",
    email: "Omarroaman@info.com",
    otherPerson: {
      firstName: "حجر",
      familyName: "شخص آخر",
      phoneNumber: "+456 6582 58520",
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold">{t("index.booking_details")}</h2>
          <div className="bg-blue-100 text-blue-500 p-2 rounded text-xs">
            {t("index.onrequest")}
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <Trash2 className="size-5" />
          <Link href={"/my-bookings/book/edit"}>
            <Pencil className="size-5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <GuestInfoDisplay {...guestData} status={bookingStatus} />
        <BookingSummary status={bookingStatus} />
      </div>
    </div>
  );
}
