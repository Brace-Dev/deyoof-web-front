import { useExtracted, useTranslations } from "next-intl";
import { CustomizedCarousel } from "../customized-carousel";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";

interface DestinationCardProps {
  imgSrc: string;
  title: string;
  hotelsCount: number;
}

function DestinationCard({ imgSrc, title, hotelsCount }: DestinationCardProps) {
  const t = useExtracted();
  return (
    // : React.FC<DestinationCardProps> =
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
                {hotelsCount}

                {hotelsCount === 1 ? t("index.hotels") : t("index.hotel")}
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
}
export default function FamousDestinations() {
  const t = useTranslations();

  const rawData = [
    { id: 1, title: "بغداد", hotels: 124, img: "/imgs/hotel.png" },
    { id: 2, title: "بغداد", hotels: 98, img: "/imgs/hotel.png" },
    { id: 3, title: "بغداد", hotels: 155, img: "/imgs/hotel.png" },
    { id: 4, title: "بغداد", hotels: 72, img: "/imgs/hotel.png" },
    { id: 5, title: "بغداد", hotels: 110, img: "/imgs/hotel.png" },
    { id: 6, title: "بغداد", hotels: 65, img: "/imgs/hotel.png" },
  ];

  const carouselItems = rawData.map((item) => ({
    id: item.id,
    content: (
      <DestinationCard
        imgSrc={item.img}
        title={item.title}
        hotelsCount={item.hotels}
      />
    ),
  }));

  return (
    <div className="md:py-10 sm:py-6 py-4">
      <h2 className="text-4xl font-bold text-gray-600 text-center">
        {t("index.famous_destination")}
      </h2>
      <div className="overflow-x-hidden py-8">
        <CustomizedCarousel
          isFade={false}
          items={carouselItems}
          itemBasisClass=" sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
          className="max-w-none rtl:flex-row-reverse"
        />
      </div>
    </div>
  );
}
