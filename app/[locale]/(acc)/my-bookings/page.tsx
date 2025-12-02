import Breadcrumb from "@/components/breadcrumb";
import MyBookings from "@/components/my-bookings";

export default function MyBooking() {
  return (
    <div className="py-6 space-y-6 container mx-auto">
      <Breadcrumb
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.my_bookings",
          },
        ]}
      />
      <MyBookings />
    </div>
  );
}
