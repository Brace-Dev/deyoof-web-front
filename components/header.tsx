import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { useTranslations } from "next-intl";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
export default function Header() {
  const t = useTranslations();
  return (
    <div className="absolute top-0 w-full z-50 py-4 flex justify-between items-center container mx-auto">
      <Link href={"/"}>
        <Image
          src={"/imgs/logo.svg"}
          alt="logo"
          width={1000}
          height={1000}
          className="w-28"
        />
      </Link>
      <div className="hidden sm:flex gap-4">
        <Button variant={"outline"} className="py-3 h-auto">
          {t("index.login")}
        </Button>
        <Button className="py-3 h-auto px-6">{t("index.subscription")}</Button>
      </div>
      <Sheet>
        <SheetTrigger className="sm:hidden text-white relative z-50">
          <Menu />
        </SheetTrigger>
        <SheetContent>
          <div className="flex flex-col py-12 gap-2 px-4">
            <Button variant={"outline"} className="py-3 h-auto">
              {t("index.login")}
            </Button>
            <Button className="py-3 h-auto px-6">
              {t("index.subscription")}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
