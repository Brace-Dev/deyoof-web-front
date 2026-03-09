"use client";

import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { FaTiktok, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import { Link } from "@/navigation";
import LanguageSwitcher from "./language-switcher";
import { useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { ContactForm } from "./contact/contact-form";
import { useSystemSettings } from "@/hooks";

export default function Footer() {
  const t = useTranslations();
  const { settings } = useSystemSettings();

  const socialLinks = settings?.social_links;

  return (
    <div className="py-8 bg-(--dark-bg) text-white">
      <div className="flex sm:flex-nowrap flex-wrap gap-4 container sm:px-0 px-4">
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-6 sm:flex-1">
          <div className="sm:space-y-4 space-y-1.5">
            <Image
              src="/imgs/logo.svg"
              alt="logo"
              width={500}
              height={500}
              className="sm:w-28 w-20"
              loading="eager"
            />
            <div className="max-w-md c">
              <div
                className="prose-content"
                style={{ color: "white" }}
                dangerouslySetInnerHTML={{
                  __html: settings?.footer_description || "",
                }}
              />
            </div>
          </div>
          <div className="sm:space-y-4 space-y-1.5">
            <h2 className="sm:text-xl  font-bold">{t("index.support")}</h2>
            <ul>
              <li>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost"
                      className="hover:bg-transparent text-white/70! hover:text-white! p-0 h-auto w-auto"
                    >
                      {t("contact.title")}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="md:max-w-[80vw] w-full">
                    <DialogHeader className=" flex flex-col items-start gap-2">
                      <DialogTitle> {t("contact.need_help")}</DialogTitle>
                      <DialogDescription className="text-start">
                        {t("contact.help_description")}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="no-scrollbar w-full max-h-[80vh] overflow-y-auto px-4">
                      <div className="flex md:flex-row flex-col gap-6 h-full">
                        <div className="flex-1">
                          <div className="mt-6">
                            <ContactForm />
                          </div>
                        </div>
                        <div className="md:w-80 md:h-full h-96 bg-gray-200/60 rounded-md flex justify-center items-center">
                          {" "}
                          <Image
                            src="/imgs/contact_us.png"
                            alt="contact us"
                            width={1000}
                            height={1000}
                            quality={100}
                            loading="lazy"
                            className="w-42  my-auto h-full object-contain"
                          />
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>{" "}
              </li>
              <li>
                <Link className="text-white/70" href="/privacy-policy">
                  {t("index.privacy_policy")}
                </Link>
              </li>
              <li>
                <Link className="text-white/70" href="/terms-and-conditions">
                  {t("index.terms_conditions")}
                </Link>
              </li>
            </ul>
          </div>
          <div className="sm:space-y-4 space-y-1.5">
            <h2 className="sm:text-xl  font-bold">{t("index.quick_links")}</h2>
            <ul>
              <li>
                <Link className="text-white/70" href="/">
                  {t("index.home")}
                </Link>
              </li>
              <li>
                <Link className="text-white/70" href="/search?hotel_type=hotel">
                  {t("index.hotels")}
                </Link>
              </li>
              <li>
                <Link
                  className="text-white/70"
                  href="/search?hotel_type=resort"
                >
                  {t("index.resorts")}
                </Link>
              </li>
              <li>
                <Link
                  className="text-white/70"
                  href="/search?hotel_type=hostel"
                >
                  {t("index.hostels")}
                </Link>
              </li>
            </ul>
          </div>
          <div className="sm:space-y-4 space-y-1.5 flex flex-col items-start">
            <h2 className="sm:text-xl  font-bold">{t("index.mobile")}</h2>
            <a
              href={settings?.mobile_app_links.ios || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="border py-2 px-4 rounded-md flex items-center gap-4 justify-between min-w-44"
            >
              <div className="text-sm">
                <p>{t("index.get_it_from")}</p>
                <p>{t("index.app_store")}</p>
              </div>
              <div className="max-w-sm border-s border-s-white/40 ps-4">
                <Image
                  src="/imgs/apple-store.svg"
                  alt="apply"
                  width={100}
                  height={100}
                  className="w-6"
                  loading="lazy"
                />
              </div>
            </a>
            <a
              href={settings?.mobile_app_links.android || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="border py-2 px-4 rounded-md flex items-center gap-4 justify-between min-w-44"
            >
              <div className="text-sm">
                <p>{t("index.download_from")}</p>
                <p>{t("index.google_play")}</p>
              </div>
              <div className="max-w-sm border-s border-s-white/40 ps-4">
                <Image
                  src="/imgs/play-store.svg"
                  alt="apply"
                  width={100}
                  height={100}
                  className="w-6"
                  loading="lazy"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
      <hr className="border-white/20 my-6" />
      <div className="container py-2 flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <ul className="flex items-center gap-3">
            {socialLinks?.facebook && (
              <li>
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </li>
            )}
            {socialLinks?.instgram && (
              <li>
                <a
                  href={socialLinks.instgram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-400 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </li>
            )}
            {socialLinks?.x && (
              <li>
                <a
                  href={socialLinks.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-300 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </li>
            )}
            {socialLinks?.tiktok && (
              <li>
                <a
                  href={socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white/70 transition-colors"
                >
                  <FaTiktok className="w-5 h-5" />
                </a>
              </li>
            )}
            {socialLinks?.whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${socialLinks.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors"
                >
                  <FaWhatsapp className="w-5 h-5" />
                </a>
              </li>
            )}
            {socialLinks?.linkedin && (
              <li>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </li>
            )}
          </ul>
          <LanguageSwitcher />
        </div>
        <div className="text-sm">{t("index.copyright")}</div>
      </div>
    </div>
  );
}
