"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useUser } from "@/hooks";
import { useAuthActions } from "@/lib/auth-store";
import { verifyEmailChange } from "@/components/company/api";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Loader2, ArrowLeft, ArrowRight, Mail } from "lucide-react";

const createOtpSchema = (t: (key: string) => string) =>
  z.object({
    otp: z.string().min(4, {
      message: t("index.error_otp_min"),
    }),
  });

type OTPFormValues = z.infer<ReturnType<typeof createOtpSchema>>;

export default function EmailChangeOTPForm() {
  const t = useTranslations();
  const router = useRouter();
  const { pendingEmailChange } = useUser();
  const { clearPendingEmailChange } = useAuthActions();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<OTPFormValues>({
    resolver: zodResolver(createOtpSchema(t)),
    defaultValues: { otp: "" },
  });

  // Redirect if no pending email
  if (!pendingEmailChange) {
    router.push("/my-profile");
    return null;
  }

  async function onSubmit(data: OTPFormValues) {
    if (!pendingEmailChange) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await verifyEmailChange({
        email: pendingEmailChange,
        verification_code: data.otp,
      });

      if (response.success) {
        clearPendingEmailChange();
        toast.success(t("index.email_verified_success"));
        router.push("/my-profile");
      } else {
        setError(response.message || t("index.verification_failed"));
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t("index.verification_failed"),
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleBack() {
    clearPendingEmailChange();
    router.push("/my-profile/edit");
  }

  return (
    <div className="bg-white p-6 rounded-lg border border-black/20">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Mail className="w-8 h-8 text-primary" />
        </div>
        <h2 className="sm:text-xl text-lg font-semibold">{t("index.verify_email")}</h2>
        <p className="text-gray-500 mt-2">{t("index.otp_sent_to")}</p>
        <p className="text-primary font-medium">{pendingEmailChange}</p>
      </div>

      {/* Error display */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg mb-4 text-center text-sm">
          {error}
        </div>
      )}

      {/* OTP Form */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem className="flex flex-col items-center">
                <FormControl>
                  <InputOTP maxLength={6} {...field}>
                    <InputOTPGroup className="gap-2" dir="ltr">
                      {[0, 1, 2, 3, 4, 5].map((index) => (
                        <InputOTPSlot
                          key={index}
                          index={index}
                          className="w-12 h-12 text-lg border-gray-300"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full h-12" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                {t("index.verifying")}
              </>
            ) : (
              t("index.verify")
            )}
          </Button>
        </form>
      </Form>

      {/* Back button */}
      <Button variant="ghost" onClick={handleBack} className="w-full mt-4">
        <ArrowLeft className="w-4 h-4 me-2 rtl:hidden" />
        <ArrowRight className="w-4 h-4 me-2 ltr:hidden" />
        {t("index.back")}
      </Button>
    </div>
  );
}
