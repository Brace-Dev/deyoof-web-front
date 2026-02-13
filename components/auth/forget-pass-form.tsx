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
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { Mail } from "lucide-react";
import Image from "next/image";
import { AuthFormProps } from "./types/auth-form-types";
import { useTranslations } from "next-intl";
import { usePasswordResetContext } from "./password-reset-context";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    email: z.string().email({
      message: t("index.error_email_invalid"),
    }),
  });

type ForgetPasswordFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: ForgetPasswordFormValues = {
  email: "",
};

export function ForgetPasswordForm({ setType }: AuthFormProps) {
  const t = useTranslations();
  const { requestReset, isLoading, error, clearError } =
    usePasswordResetContext();
  const form = useForm<ForgetPasswordFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: ForgetPasswordFormValues) {
    clearError();
    const result = await requestReset(data.email);
    if (result.success) {
      setType("otp");
    }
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
        <h2 className="sm:text-2xl text-lg font-bold text-gray-800">
          {t("index.forgot_password_title")}
        </h2>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="space-y-2 text-start">
              <FormLabel className="text-start font-medium text-gray-700">
                {t("index.email_label")}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    type="email"
                    placeholder={t("index.enter_email_placeholder")}
                    className="w-full ps-12 border-gray-300 rounded-lg h-12 text-start"
                    {...field}
                  />
                </FormControl>
                <Mail className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
              <FormMessage className="text-start" />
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
          {isLoading ? t("index.submitting") : t("index.continue")}
        </Button>

        <div className="text-center mt-4 text-sm">
          <p className="text-gray-600">
            {t("index.changed_mind")}{" "}
            <Button
              type="button"
              onClick={() => setType("login")}
              className="font-bold p-0 h-auto bg-transparent hover:bg-transparent text-blue-600"
            >
              {t("index.login_title")}
            </Button>
          </p>
        </div>
      </form>
    </Form>
  );
}
