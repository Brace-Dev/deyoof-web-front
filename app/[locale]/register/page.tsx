import { RegisterForm } from "@/components/auth/register-form";
import MobileApps from "@/components/mobile-apps";
import Link from "next/link";

export default function Register() {
  return (
    <div className="bg-[#1111111A] p-6 space-y-6">
      <div>
        <div className="flex gap-2 text-gray-600">
          <Link href={"/"}>home</Link> <div>/</div>
          <div>new account</div>
        </div>
        <h2 className="font-bold">new account</h2>
      </div>
      {/* breadcrumb */}
      <div className="max-w-2xl mx-auto min-h-screen pb-10">
        <RegisterForm />
      </div>
      <div className="sm:hidden">
        <MobileApps />
      </div>
    </div>
  );
}
