import Breadcrumb from "@/components/breadcrumb";
import EmailChangeOTPForm from "@/components/my-profile/email-change-otp-form";

export default function VerifyEmailPage() {
  return (
    <div className="py-6 space-y-6 container mx-auto sm:px-0 px-4">
      <Breadcrumb
        title="index.verify_email"
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.my_account",
            link: "/my-profile",
          },
          {
            title: "index.verify_email",
          },
        ]}
      />
      <div className="max-w-md mx-auto">
        <EmailChangeOTPForm />
      </div>
    </div>
  );
}
