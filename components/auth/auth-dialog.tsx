"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import { CarouselDots } from "../ui/carousel-dots";
import { useEffect, useState, useCallback } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { LoginForm } from "./login-form";
import { ForgetPasswordForm } from "./forget-pass-form";
import ResetPassForm from "./reset-pass-form";
import OTPForm from "./otp-form";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { PasswordResetProvider } from "./password-reset-context";

interface AuthDialogProps {
  // children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AuthDialog({
  // children,
  open,
  onOpenChange,
}: AuthDialogProps) {
  const t = useTranslations();
  const slides = [
    { id: 1, img: "/imgs/login.svg" },
    { id: 2, img: "/imgs/forget-pass.svg" },
    { id: 3, img: "/imgs/reset-pass.svg" },
  ];

  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [type, setType] = useState<"login" | "otp" | "reset" | "forget">(
    "login",
  );

  // Reset form type to login when dialog closes
  useEffect(() => {
    if (!open) {
      setType("login");
    }
  }, [open]);

  // Connect dots → carousel
  const onDotClick = useCallback(
    (index: number) => {
      if (embla) embla.scrollTo(index);
    },
    [embla],
  );

  // Sync selected index & snaps
  useEffect(() => {
    if (!embla) return;

    const updateSlides = () => {
      setSelectedIndex(embla.selectedScrollSnap());
      setScrollSnaps(embla.scrollSnapList());
    };

    embla.on("select", updateSlides);
    updateSlides();

    return () => {
      embla.off("select", updateSlides);
    };
  }, [embla]);

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogTitle className="hidden">auth</AlertDialogTitle>
      <AlertDialogContent className="sm:max-w-7xl p-0 bg-[#F3F3F3] overflow-y-scroll max-h-[calc(100vh-2rem)] scrollbar-hide">
        <div className="relative flex flex-col md:flex-row-reverse rtl:md:flex-row-reverse gap-6 min-h-128 sm:px-14 py-10 px-4">
          <div className="absolute top-2 end-2">
            <AlertDialogCancel className="  hover:bg-white aspect-square w-auto rounded-full h-auto border-none bg-white text-gray-600">
              X
            </AlertDialogCancel>
          </div>
          <div className="hidden md:block md:w-1/2 p-6 border border-black/10 rounded-md">
            <Carousel
              plugins={[
                Autoplay({
                  delay: 5000,
                }),
              ]}
              className="relative w-full"
              dir="ltr"
              setApi={(api) => setEmbla(api ?? null)} // ✅ FIXED
            >
              <CarouselContent className=" ">
                {slides.map((slide) => (
                  <CarouselItem key={slide.id}>
                    <Image
                      loading="eager"
                      src={slide.img}
                      alt=""
                      width={1000}
                      height={1000}
                      className="max-w-56 mx-auto w-full h-56 object-contain"
                    />
                    <div className="text-black text-center space-y-4 mt-4">
                      <h3 className="sm:text-xl text-lg font-bold">
                        {t("auth_dialog.explore_title")}{" "}
                        <span className="text-primary">
                          {t("auth_dialog.world")}
                        </span>{" "}
                        <span className="text-blue-700">
                          {t("auth_dialog.deyoof")}
                        </span>
                      </h3>
                      <p>{t("auth_dialog.explore_description")}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <div className="absolute md:-bottom-[50%] end-[50%] translate-x-[50%] ">
                <CarouselDots
                  scrollSnaps={scrollSnaps}
                  selectedIndex={selectedIndex}
                  onDotClick={onDotClick}
                />
              </div>
            </Carousel>
          </div>
          <div className="w-full md:w-1/2 p-8 bg-white rounded-md shadow-md sm:order-2 -order-1">
            <PasswordResetProvider>
              {type === "login" ? (
                <LoginForm
                  type={type}
                  setType={setType}
                  onSuccess={() => onOpenChange(false)}
                />
              ) : type === "otp" ? (
                <OTPForm type={type} setType={setType} />
              ) : type === "reset" ? (
                <ResetPassForm type={type} setType={setType} />
              ) : type === "forget" ? (
                <ForgetPasswordForm type={type} setType={setType} />
              ) : null}
            </PasswordResetProvider>
          </div>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
