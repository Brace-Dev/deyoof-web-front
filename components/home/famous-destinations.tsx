import { useTranslations } from "next-intl";
import { CustomizedCarousel } from "../customized-carousel";
import Image from "next/image"; // Assuming you are using Next.js Image component
import { ArrowLeft } from "lucide-react"; // Icons for title and hotels
import { Button } from "../ui/button";

// ----------------------------------------
// 1. Define the specific Card Component
// ----------------------------------------

interface DestinationCardProps {
  imgSrc: string;
  title: string;
  hotelsCount: number;
}

const DestinationCard: React.FC<DestinationCardProps> = ({
  imgSrc,
  title,
  hotelsCount,
}) => (
  <div className="group relative overflow-hidden rounded-xl shadow-lg bg-white h-full w-full transform transition duration-300 hover:scale-[1.02]">
    {/* Image */}
    <div className="relative w-full aspect-4/3 min-h-96 overflow-hidden">
      <Image
        src={imgSrc}
        alt={title}
        fill
        sizes="(max-width: 640px) 100vw, 50vw"
        className="absolute top-0 object-cover transition-transform duration-500 group-hover:scale-110"
      />
      {/* Content Overlay */}
      <div className="p-4 relative z-50 h-full flex flex-col justify-end">
        {/* Title */}
        <div className="flex justify-between gap-4 items-center">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center mb-2">
              {title}
            </h3>

            {/* Hotels Count */}
            <div className="text-sm text-white flex items-center">
              {hotelsCount} {hotelsCount === 1 ? "فنادق" : "فندق"}
            </div>
          </div>
          <Button
            variant={"ghost"}
            className="relative border px-6! text-white w-auto rounded-full hover:bg-transparent hover:text-white"
          >
            <div className="w-full h-full rounded-full backdrop-blur-xs absolute"></div>
            <ArrowLeft className="size-4 relative z-50" />
          </Button>
        </div>
      </div>
    </div>
  </div>
);

// ----------------------------------------
// 2. Update the Main Component
// ----------------------------------------

export default function FamousDestinations() {
  const t = useTranslations();

  // 💡 Sample data with Image, Title, and Hotel Count
  const rawData = [
    { id: 1, title: "بغداد", hotels: 124, img: "/imgs/hotel.png" },
    { id: 2, title: "بغداد", hotels: 98, img: "/imgs/hotel.png" },
    { id: 3, title: "بغداد", hotels: 155, img: "/imgs/hotel.png" },
    { id: 4, title: "بغداد", hotels: 72, img: "/imgs/hotel.png" },
    { id: 5, title: "بغداد", hotels: 110, img: "/imgs/hotel.png" },
    { id: 6, title: "بغداد", hotels: 65, img: "/imgs/hotel.png" },
  ];

  // Map raw data to the structure expected by CustomizedCarousel
  const carouselItems = rawData.map((item) => ({
    id: item.id,
    content: (
      // Render the new DestinationCard component
      <DestinationCard
        imgSrc={item.img}
        title={item.title} // Use translation key
        hotelsCount={item.hotels}
      />
    ),
  }));

  // Note on itemBasisClass: basis-1/5 means 5 items per view.
  return (
    <div className="py-10">
      <h2 className="text-4xl font-bold text-gray-600 text-center py-10">
        {t("index.famous_destination")}
      </h2>
      <div className="overflow-x-hidden py-8">
        <CustomizedCarousel
          items={carouselItems}
          // basis-1/5 shows 5 items on large screens (100% / 5 = 20%)
          // basis-1/2 shows 2 items on small screens
          itemBasisClass="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 ps-4"
          className="max-w-none rtl:flex-row-reverse"
        />
      </div>
    </div>
  );
}
