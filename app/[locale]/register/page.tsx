import { RegisterForm } from "@/components/auth/register-form";
import Breadcrumb from "@/components/breadcrumb";
import MobileApps from "@/components/mobile-apps";

export default function Register() {
  return (
    <div className=" p-6 space-y-6 container mx-auto">
      {/* breadcrumb */}

      <Breadcrumb
        title="index.new_acc"
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.new_acc",
          },
        ]}
      />

      <div className="max-w-2xl mx-auto min-h-screen pb-10">
        <RegisterForm />
      </div>
      <div className="sm:hidden">
        <MobileApps />
      </div>
    </div>
  );
}
