"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { useTranslations } from "next-intl";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useCallback, useState } from "react";
import AuthDialog from "./auth/auth-dialog";
import { usePathname } from "@/navigation";
import { useSearchParams } from "next/navigation";
// import { LoginForm } from "./auth/login-form";
export default function Header() {
  const t = useTranslations();
  // 💡 Use the hooks here to get the location info
  const pathname = usePathname();
  const searchParams = useSearchParams();
  console.log(searchParams, pathname);
  // State for the Auth Dialog
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  // const [authComponent, setAuthComponent] = useState(<LoginForm />);
  // Handler to open the dialog with the desired component
  const handleLoginClick = useCallback(() => {
    // Example: Pass the LoginForm component and set the title
    // setAuthComponent(<LoginForm />);
    setIsAuthDialogOpen(true);
  }, []);

  return (
    <>
      <div
        className={`w-full py-3 flex justify-center  z-50 ${
          pathname == "/" ? "absolute top-0 bg-transparent" : ""
        }`}
      >
        <div className="w-full max-w-6xl flex justify-between items-center px-4">
          <Link href={"/"} className="shrink-0">
            <Image
              src={"/imgs/logo.svg"}
              alt="logo"
              width={1000}
              height={1000}
              className="w-24"
            />
          </Link>
          <div className="hidden sm:flex gap-4">
            {/* Dialog Trigger Button */}
            <Button
              variant={"ghost"}
              className={`py-2 h-auto font-normal ${
                pathname == "/" ? ' bg-white/10 text-white hover:border-none':'bg-gray-200'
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
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger className="sm:hidden text-gray-800 relative z-50">
              <Menu />
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col py-12 gap-2 px-4">
                <Button
                  variant={"outline"}
                  className={`py-3 h-auto`}
                  onClick={handleLoginClick}
                >
                  {t("index.login")}
                </Button>
     <Link
              href={"/register"}
              className="py-2 h-auto px-6 bg-primary text-blue-800 rounded-md"
            >                  {t("index.subscription")}
                </Link>
              </div>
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
