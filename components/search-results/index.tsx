import HotelFilterSidebar from "./filter-sidebar";
import HotelCard from "./hotel-card";
import SearchCard from "./search-card";

// Sample hotel data
const sampleHotels = [
  {
    id: "1",
    name: "روناتا رويال نايل",
    location:
      "شارع 62 ، المتنزه، مدينة 609 منطقة الحرق، بعداد، محافظة بغداد، العراق",
    rating: 5,
    originalPrice: 420000,
    discountedPrice: 320000,
    discount: 50,
    category: "فندق و منتجع سياسي",
    image: "/imgs/hotel.png",
  },
  {
    id: "2",
    name: "فندق بغداد الدولي",
    location: "شارع الأمين، منطقة الكرادة، بغداد، العراق",
    rating: 4,
    originalPrice: 350000,
    discountedPrice: 280000,
    discount: 70,
    category: "فندق سياحي",
    image: "/imgs/hotel.png",
  },
  {
    id: "3",
    name: "منتجع الزوراء",
    location: "شارع حيفا، المنصور، بغداد، العراق",
    rating: 5,
    originalPrice: 500000,
    discountedPrice: 400000,
    discount: 100,
    category: "منتجع سياحي",
    image: "/imgs/hotel.png",
  },
];

export default function SearchResults() {
  return (
    <>
      <div className="mb-6">
        <SearchCard />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-4">
        <div className="lg:col-span-1 order-last lg:order-first">
          <HotelFilterSidebar />
        </div>
        <div className="lg:col-span-3 space-y-4">
          {sampleHotels.map((hotel) => (
            <HotelCard key={hotel.id} {...hotel} />
          ))}
        </div>
      </div>
    </>
  );
}
