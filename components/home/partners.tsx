import { useTranslations } from "next-intl";
import Image from "next/image";

export default function Partners() {
  const t = useTranslations();
  return (
    <div className="py-8">
      <div className=" text-center space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">
          {t("index.our_partners_title")}
        </h2>
        <p className="text-lg text-gray-500 font-medium">
          {t("index.our_partners_desc")}
        </p>
      </div>
      <div className="bg-muted my-8 py-6">
        <div className="py-8 flex gap-4 items-center justify-between">
          <Image
            src={"/imgs/partner-1.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/partner-2.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/partner-3.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/partner-4.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/partner-5.png"}
            alt=""
            width={1000}
            height={1000}
            className="h-12 object-contain"
          />
          <Image
            src={"/imgs/partner-6.png"}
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
