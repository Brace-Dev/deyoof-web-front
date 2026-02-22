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
import { AuthFormProps } from "./types/auth-form-types";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import { useTranslations } from "next-intl";
import { usePasswordResetContext } from "./password-reset-context";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    pin: z.string().min(6, {
      message: t("index.error_otp_min"),
    }),
  });

type OTPFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: OTPFormValues = {
  pin: "",
};

export default function OTPForm({ setType }: AuthFormProps) {
  const t = useTranslations();
  const { email, verifyCode, resendCode, isLoading, error, clearError } =
    usePasswordResetContext();
  const form = useForm<OTPFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: OTPFormValues) {
    clearError();
    const result = await verifyCode(data.pin);
    if (result.success) {
      setType("reset");
    }
  }

  async function handleResend() {
    clearError();
    await resendCode();
  }

  return (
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
          <h2 className="sm:text-2xl text-lg text-center font-bold text-gray-800">
            {t("index.verification_code")}
          </h2>
          <p className="text-center">{t("index.otp_instruction")}</p>
          {email && (
            <p className="text-center text-sm text-gray-500" dir="ltr">
              {email}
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
                    className="gap-3 sm:gap-4 justify-center mx-auto"
                  >
                    <InputOTPSlot
                      className="border rounded-md! w-10 sm:w-12 h-10 mx-auto"
                      index={0}
                    />
                    <InputOTPSlot
                      className="border rounded-md! w-10 sm:w-12 h-10 mx-auto"
                      index={1}
                    />
                    <InputOTPSlot
                      className="border rounded-md! w-10 sm:w-12 h-10 mx-auto"
                      index={2}
                    />
                    <InputOTPSlot
                      className="border rounded-md! w-10 sm:w-12 h-10 mx-auto"
                      index={3}
                    />
                    <InputOTPSlot
                      className="border rounded-md! w-10 sm:w-12 h-10 mx-auto"
                      index={4}
                    />
                    <InputOTPSlot
                      className="border rounded-md! w-10 sm:w-12 h-10 mx-auto"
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
          {isLoading ? t("index.submitting") : t("index.confirm")}
        </Button>

        <div className="text-center mt-4 text-sm">
          <p className="text-gray-600">
            {t("index.didnt_receive_code")}{" "}
            <Button
              type="button"
              onClick={handleResend}
              disabled={isLoading}
              className="font-bold p-0 h-auto bg-transparent hover:bg-transparent text-blue-600"
            >
              {t("index.resend")}
            </Button>
          </p>
        </div>

        <div className="text-center text-sm">
          <p className="text-gray-600">
            {t("index.changed_mind")}{" "}
            <Button
              type="button"
              onClick={() => setType("forget")}
              className="font-bold p-0 h-auto bg-transparent hover:bg-transparent text-blue-600"
            >
              {t("index.go_back")}
            </Button>
          </p>
        </div>
      </form>
    </Form>
  );
}
