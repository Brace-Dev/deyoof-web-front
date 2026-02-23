import Breadcrumb from "@/components/breadcrumb";
import BookDetails from "@/components/my-bookings/book-details";

interface BookingDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function BookingDetails({ params }: BookingDetailsPageProps) {
  const { id } = await params;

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
        {/* Adding the key here forces the component to re-mount when the ID changes */}
        <BookDetails id={id} key={id} />
      </div>
    </div>
  );
}