import BookingComponent from "@/components/booking";
import Breadcrumb from "@/components/breadcrumb";

export default function EditBookingDetails() {
  return (
    <div className="py-6 space-y-6 container mx-auto sm:px-0 px-4">
      <Breadcrumb
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.mybookings",
            link: "/my-bookings",
          },
          {
            title: "index.booking_details",
          },
        ]}
      />
      <div>
        <BookingComponent />
      </div>
    </div>
  );
}
