"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { useTranslations } from "next-intl";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useCallback, useState } from "react";
import AuthDialog from "./auth/auth-dialog";
// import { LoginForm } from "./auth/login-form";
export default function Header() {
  const t = useTranslations();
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
      <div className="w-full py-4 flex justify-center sticky top-0 bg-white/90 backdrop-blur-sm shadow-sm z-50">
        <div className="w-full max-w-6xl flex justify-between items-center px-4">
          <Link href={"#"} className="shrink-0">
            <Image
              src={"/imgs/logo.svg"}
              alt="logo"
              width={1000}
              height={1000}
              className="w-28"
            />
          </Link>
          <div className="hidden sm:flex gap-4">
            {/* Dialog Trigger Button */}
            <Button
              variant={"outline"}
              className="py-2 h-auto"
              onClick={handleLoginClick}
            >
              {t("index.login")}
            </Button>
            <Button className="py-2 h-auto px-6">
              {t("index.subscription")}
            </Button>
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
                  className="py-3 h-auto"
                  onClick={handleLoginClick}
                >
                  {t("index.login")}
                </Button>
                <Button className="py-3 h-auto px-6">
                  {t("index.subscription")}
                </Button>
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
