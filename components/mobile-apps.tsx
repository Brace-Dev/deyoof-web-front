import { useTranslations } from "next-intl";
import Image from "next/image";

export default function MobileApps() {
  const t = useTranslations();
  return (
    <div className="pt-20">
      <div className="container mx-auto flex justify-between gap-6 flex-wrap sm:px-0 px-4">
        <div className="flex gap-8 flex-col max-w-2xl md:pb-4 pb-8">
          <h2 className="text-3xl font-bold text-gray-600 max-w-xl">
            {t("index.mobile_apps_title")}
          </h2>
          <p className="text-lg text-gray-500 font-medium">
            {t("index.mobile_apps_desc")}
          </p>
          <div className="space-y-4">
            <div className="sm:w-fit border py-2 px-4 rounded-md flex items-center gap-4 justify-between min-w-44">
              <div className="text-sm">
                <p>احصل عليه من</p>
                <p>متجر التطبيقات</p>
              </div>
              <div className="max-w-sm border-s border-s-black/20 ps-4">
                <Image
                  src="/imgs/apple-store.svg"
                  alt="apply"
                  width={100}
                  height={100}
                  className="w-6 brightness-0"
                />
              </div>
            </div>
            <div className="sm:w-fit border py-2 px-4 rounded-md flex items-center gap-4 justify-between min-w-44">
              <div className="text-sm">
                <p>قم بتنزيله من</p>
                <p>جوجل بلاي</p>
              </div>
              <div className="max-w-sm border-s border-s-black/20 ps-4">
                <Image
                  src="/imgs/play-store.svg"
                  alt="apply"
                  width={100}
                  height={100}
                  className="w-6 brightness-0"
                />
              </div>
            </div>
          </div>
        </div>
        <Image
          src={"/imgs/mobile-screen.png"}
          alt="mobile-app"
          width={1000}
          height={1000}
          className="w-fit mt-auto h-full object-contain sm:max-w-sm mx-auto md:mx-0 md:order-2 -order-1"
        />
      </div>
    </div>
  );
}
