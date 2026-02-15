import Breadcrumb from "@/components/breadcrumb";
import CartBar from "@/components/cart/cart-bar";
import HotelComponent from "@/components/hotel";

interface HotelPageProps {
  params: Promise<{ id: string }>;
}

export default async function Hotel({ params }: HotelPageProps) {
  const { id } = await params;
  const hotelId = parseInt(id, 10);

  return (
    <div className="py-6 space-y-6 container mx-auto sm:px-0 px-4">
      <Breadcrumb
        title="index.search_results"
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.search_results",
          },
        ]}
      />
      <div>
        <HotelComponent hotelId={hotelId} />
      </div>
      <CartBar />
    </div>
  );
}
