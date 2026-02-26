"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import Image from "next/image";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import { useTranslations } from "next-intl";
import { useAuth, useUser } from "@/hooks";
import { useAuthActions } from "@/lib/auth-store";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    pin: z.string().min(4, {
      message: t("index.error_otp_min"),
    }),
  });

type OTPFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: OTPFormValues = {
  pin: "",
};

interface RegisterOTPFormProps {
  onBack: () => void;
  onSuccess: () => void;
}

function isNoPendingVerificationError(error: string): boolean {
  const errorPatterns = [
    "No pending verification code found",
    "لا يوجد رمز تحقق معلق",
    "no pending verification",
  ];
  return errorPatterns.some((pattern) =>
    error.toLowerCase().includes(pattern.toLowerCase()),
  );
}

export function RegisterOTPForm({ onBack, onSuccess }: RegisterOTPFormProps) {
  const t = useTranslations();
  const { verifyEmail, resendVerification, isLoading, error, clearError } =
    useAuth();
  const { pendingEmail } = useUser();
  const { clearPendingVerification } = useAuthActions();

  const form = useForm<OTPFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: OTPFormValues) {
    clearError();
    const result = await verifyEmail(data.pin);
    if (result.success) {
      toast.success(t("index.email_verified_success"));
      // reset form
      form.reset();
      clearPendingVerification();
      onSuccess();
    } else if (result.error && isNoPendingVerificationError(result.error)) {
      // No pending verification means email is already verified or code expired
      // Clear local pending state and redirect to login
      clearPendingVerification();
      toast.info(t("index.email_already_verified"));
      onSuccess();
    }
  }

  async function handleResend() {
    clearError();
    await resendVerification();
  }

  return (
    <div className="p-4 bg-white shadow-md border border-black/20 rounded-md">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="border-b border-black/20 pb-2">
            <Image
              loading="lazy"
              src="/imgs/logo.svg"
              alt=""
              width={1000}
              height={1000}
              className="w-24 mx-auto"
            />
          </div>
          <div className="space-y-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onBack}
              className="p-0 h-auto hover:bg-transparent cursor-pointer"
            >
              <ArrowRight className="w-5 h-5 ml-1 rtl:rotate-0 rotate-180" />
              {t("index.go_back")}
            </Button>
            <h2 className="sm:text-2xl text-lg text-center font-bold text-gray-800">
              {t("index.verify_email_title")}
            </h2>
            <p className="text-center text-gray-600">
              {t("index.verify_email_instruction")}
            </p>
            {pendingEmail && (
              <p className="text-center font-medium text-primary">
                {pendingEmail}
              </p>
            )}
          </div>
          <FormField
            control={form.control}
            name="pin"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <InputOTP maxLength={6} {...field}>
                    <InputOTPGroup
                      dir="ltr"
                      className="gap-4 justify-center mx-auto"
                    >
                      <InputOTPSlot
                        className="border rounded-md! w-14 h-12 mx-auto text-lg"
                        index={0}
                      />
                      <InputOTPSlot
                        className="border rounded-md! w-14 h-12 mx-auto text-lg"
                        index={1}
                      />
                      <InputOTPSlot
                        className="border rounded-md! w-14 h-12 mx-auto text-lg"
                        index={2}
                      />
                      <InputOTPSlot
                        className="border rounded-md! w-14 h-12 mx-auto text-lg"
                        index={3}
                      />
                      <InputOTPSlot
                        className="border rounded-md! w-14 h-12 mx-auto text-lg"
                        index={4}
                      />
                      <InputOTPSlot
                        className="border rounded-md! w-14 h-12 mx-auto text-lg"
                        index={5}
                      />
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Error display */}
          {error && (
            <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded border border-red-200">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-auto text-white font-bold py-3 rounded-md text-lg transition-colors"
            disabled={isLoading}
          >
            {isLoading ? t("index.verifying") : t("index.confirm")}
          </Button>

          <div className="text-center mt-4 text-sm">
            <p className="text-gray-600">
              {t("index.didnt_receive_code")}{" "}
              <Button
                type="button"
                variant="ghost"
                onClick={handleResend}
                disabled={isLoading}
                className="font-bold p-0 h-auto hover:bg-transparent text-primary transition-colors"
              >
                {t("index.resend")}
              </Button>
            </p>
          </div>
        </form>
      </Form>
    </div>
  );
}
