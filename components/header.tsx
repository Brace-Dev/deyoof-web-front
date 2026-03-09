"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { useLocale, useTranslations } from "next-intl";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  CalendarDays,
  ChevronDown,
  LogOut,
  Menu,
  UserCircle,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import AuthDialog from "./auth/auth-dialog";
import { usePathname } from "@/navigation";
import { useUser } from "@/hooks/useUser";
import { useAuth } from "@/hooks/useAuth";
import { useCompanyBalance, useCompanyProfile } from "@/hooks";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const { user, isLoggedIn, isHydrated } = useUser();
  const { logout } = useAuth();
  const { balance, isLoading: balanceLoading } = useCompanyBalance();
  const { profile } = useCompanyProfile();
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const handleLoginClick = useCallback(() => {
    setIsAuthDialogOpen(true);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsAuthDialogOpen(false);
  }, [pathname]);

  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";
  return (
    <>
      <div
        className={`w-full text-xs! py-3 flex justify-center  z-50 ${
          pathname == "/" ? "absolute top-0 bg-transparent" : "bg-white"
        }`}
      >
        <div className="w-full container mx-auto flex justify-between items-center sm:px-0 px-4">
          <Link href={"/"} className="shrink-0">
            <Image
              loading="eager"
              src={"/imgs/logo.svg"}
              alt="logo"
              width={1000}
              height={1000}
              className="w-24"
            />
          </Link>
          <div className="hidden sm:flex gap-4">
            {!isHydrated ? (
              <div className="h-9 w-24 bg-gray-200 rounded animate-pulse" />
            ) : isLoggedIn && user ? (
              <DropdownMenu dir={dir}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className={`hover:bg-transparent hover:text-white focus-visible:ring-0 flex items-center
                      ${pathname == "/" ? "text-white hover:text-white" : "text-black hover:text-black"}`}
                  >
                    {t("index.my_account")}
                    <ChevronDown />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="text-xs border-black/20"
                  align={dir == "rtl" ? "end" : "start"}
                >
                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <div className="flex gap-2 items-center">
                        {profile?.logo ? (
                          <Image
                            loading="eager"
                            src={profile?.logo || user.logo}
                            alt=""
                            height={100}
                            width={100}
                            className="sm:w-8 w-4 rounded-full aspect-square object-cover"
                          />
                        ) : (
                          <div className=" sm:w-8 w-4 sm:h-8 h-4 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-semibold aspect-square object-cover">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <p className="text-xs">{user.name}</p>
                          <p className="text-xs">{user.email}</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="p-0 my-2">
                      <Link href={"/my-balance"} className="w-full">
                        <div className="flex border w-full p-2 rounded-lg border-black/20 text-xs gap-2 justify-between items-center">
                          <div className="flex gap-2 items-center">
                            <Image
                              loading="eager"
                              src={"/imgs/deyoof-balance.svg"}
                              alt=""
                              height={100}
                              width={100}
                              className="sm:w-7 w-5"
                            />
                            <div>
                              <span>
                                {(balanceLoading
                                  ? user.balance
                                  : balance
                                ).toLocaleString()}
                              </span>
                              <span>د.ع</span>
                            </div>
                          </div>
                          <div className="sm:text-base text-xs">
                            {t("index.my_balance")}
                          </div>
                        </div>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Link
                        href={"/my-profile"}
                        className="w-full flex gap-2 items-center"
                      >
                        <UserCircle />
                        <div>{t("index.profile")}</div>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Link
                        href={"/my-bookings"}
                        className="w-full flex gap-2 items-center"
                      >
                        <CalendarDays />
                        <div>{t("index.my_bookings")}</div>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={logout}
                      className="cursor-pointer"
                    >
                      <LogOut className="rotate-180" />
                      <div>{t("index.singout")}</div>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button
                  variant={"ghost"}
                  className={`py-2 h-auto font-normal ${
                    pathname == "/"
                      ? " bg-white/10 text-white hover:border-none"
                      : "bg-gray-200"
                  }`}
                  onClick={handleLoginClick}
                >
                  {t("index.login")}
                </Button>
                <Link
                  href={"/register"}
                  className="py-2 h-auto px-6 bg-primary text-blue-800 rounded-md"
                >
                  {t("index.subscription")}
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger className="sm:hidden text-gray-800 relative z-50">
              <Menu />
            </SheetTrigger>
            <SheetContent className="py-10 text-xs">
              {!isHydrated ? (
                <div className="px-4 space-y-4">
                  <div className="h-8 w-full bg-gray-200 rounded animate-pulse" />
                </div>
              ) : isLoggedIn && user ? (
                <div className="px-4 space-y-4">
                  <div>
                    <div className="flex gap-2 items-center">
                      <Image
                        loading="eager"
                        src={profile?.logo || user.logo || "/imgs/acc_logo.png"}
                        alt=""
                        height={100}
                        width={100}
                        className="sm:w-8 w-6.5"
                      />
                      <div>
                        <p className="text-xs!">{user.name}</p>
                        <p className="text-xs!">{user.email}</p>
                      </div>
                    </div>
                  </div>
                  <div className="">
                    <Link href={"/my-balance"} className="w-full">
                      <div className="flex border w-full p-2 rounded-lg border-black/20 text-xs gap-2 justify-between items-center">
                        <div className="flex gap-2 items-center">
                          <Image
                            loading="eager"
                            src={"/imgs/deyoof-balance.svg"}
                            alt=""
                            height={100}
                            width={100}
                            className="sm:w-7 w-5"
                          />
                          <div>
                            <span>
                              {(balanceLoading
                                ? user.balance
                                : balance
                              ).toLocaleString()}
                            </span>
                            <span>د.ع</span>
                          </div>
                        </div>
                        <div>{t("index.my_balance")}</div>
                      </div>
                    </Link>
                  </div>
                  <div>
                    <Link
                      href={"/my-profile"}
                      className="w-full flex gap-2 items-center"
                    >
                      <UserCircle className="size-4" />
                      <div>{t("index.profile")}</div>
                    </Link>
                  </div>
                  <div>
                    <Link
                      href={"/my-bookings"}
                      className="w-full flex gap-2 items-center"
                    >
                      <CalendarDays className="size-4"/>
                      <div>{t("index.my_bookings")}</div>
                    </Link>
                  </div>
                  <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={logout}
                  >
                    <LogOut className="rotate-180 size-4" />
                    <div>{t("index.singout")}</div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2 px-4 space-y-2">
                  <Button
                    variant={"outline"}
                    className={`py-3 h-auto`}
                    onClick={handleLoginClick}
                  >
                    {t("index.login")}
                  </Button>
                  <Link
                    href={"/register"}
                    className="py-2 h-auto px-6 text-center bg-primary text-blue-800 rounded-md"
                  >
                    {t("index.subscription")}
                  </Link>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen}>
        {/* {authComponent} */}
      </AuthDialog>
    </>
  );
}
