import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { useTranslations } from "next-intl";

export default function Header() {
  const t =useTranslations()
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
      <div className="flex gap-4">
        <Button variant={"outline"} className="py-3 h-auto">
          {t('index.login')}
        </Button>
        <Button className="py-3 h-auto px-6">
          {t('index.subscription')}
        </Button>
      </div>
    </div>
  );
}
