import { useTranslations } from "next-intl";
import Image from "next/image";

export default function FamousAirlines() {
  const t = useTranslations();
  return (
    <div className="py-8">
      <div className=" text-center space-y-4">
        <h2 className="text-3xl font-bold text-gray-600">
          {t("index.famous_airlines_title")}
        </h2>
        <p className="text-lg text-gray-500 font-medium">
          {t("index.famous_airlines_desc")}
        </p>
      </div>
      <div className="bg-muted my-8 py-6">
        <div className="py-8 flex gap-4 items-center justify-between">
          <Image
            src={"/imgs/airline-1.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/airline-2.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/airline-3.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/airline-4.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/airline-5.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/airline-6.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
        </div>
      </div>
    </div>
  );
}
