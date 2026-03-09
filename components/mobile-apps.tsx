"use client";
import { useSystemSettings } from "@/hooks";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function MobileApps() {
  const t = useTranslations();
  const { settings } = useSystemSettings();
  return (
    <div className="sm:pt-20 pt-10">
      <div className="container mx-auto flex justify-between gap-6 flex-wrap sm:px-0 px-4">
        <div className="flex gap-8 flex-col max-w-2xl md:pb-4 pb-8">
          <h2 className="md:text-3xl sm:text-xl text-lg font-bold text-gray-600 max-w-xl">
            {t("index.mobile_apps_title")}
          </h2>
          <p className="text-lg text-gray-500 font-medium">
            {t("index.mobile_apps_desc")}
          </p>
          <div className="space-y-4 space-x-4 flex flex-col items-start justify-start">
            {/* <div className="sm:w-fit border py-2 px-4 rounded-md flex items-center gap-4 justify-between min-w-44">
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
            </div> */}
            <a
              href={settings?.mobile_app_links.ios || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="border py-2 px-4 rounded-md inline-flex items-center gap-4 justify-between min-w-52"
            >
              <div className="text-sm">
                <p>{t("index.get_it_from")}</p>
                <p>{t("index.app_store")}</p>
              </div>
              <div className="max-w-sm border-s border-s-white/40 ps-4">
                <Image
                  loading="lazy"
                  src="/imgs/apple-store.svg"
                  alt="apply"
                  width={100}
                  height={100}
                  className="w-6 brightness-0"
                />
              </div>
            </a>
            <a
              href={settings?.mobile_app_links.android || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="border py-2 px-4 rounded-md inline-flex items-center gap-4 justify-between min-w-52"
            >
              <div className="text-sm">
                <p>{t("index.download_from")}</p>
                <p>{t("index.google_play")}</p>
              </div>
              <div className="max-w-sm border-s border-s-white/40 ps-4">
                <Image
                  loading="lazy"
                  src="/imgs/play-store.svg"
                  alt="apply"
                  width={100}
                  height={100}
                  className="w-6 brightness-0"
                />
              </div>
            </a>
          </div>
        </div>
        <Image
          loading="eager"
          src={"/imgs/mobile-screen.png"}
          alt="mobile-app"
          width={1000}
          height={1000}
          className="w-fit mt-auto sm:h-full h-40 object-contain sm:max-w-sm mx-auto md:mx-0 md:order-2"
        />
      </div>
    </div>
  );
}
