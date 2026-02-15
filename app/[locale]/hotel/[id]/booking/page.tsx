"use client";
import BookingComponent from "@/components/booking";
import Breadcrumb from "@/components/breadcrumb";
import { useParams } from "next/navigation";

export default function Booking() {
  const q = useParams();

  return (
    <div className="py-6 space-y-6 container mx-auto sm:px-0 px-4">
      <Breadcrumb
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.search_results",
          },
          {
            title: `${q.id}`,
            noTranslation: true,
            link: `/hotel/${q.id}`,
          },
          {
            title: "index.book_confirmation",
          },
        ]}
      />
      <div>
        <BookingComponent />
      </div>
    </div>
  );
}
