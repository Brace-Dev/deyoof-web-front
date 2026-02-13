"use client";

import { useState } from "react";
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

import { Lock, Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { AuthFormProps } from "./types/auth-form-types";
import { useTranslations } from "next-intl";
import { usePasswordResetContext } from "./password-reset-context";

const createFormSchema = (t: (key: string) => string) =>
  z
    .object({
      password: z.string().min(6, {
        message: t("index.error_password_min"),
      }),
      passwordConfirmation: z.string().min(6, {
        message: t("index.error_password_min"),
      }),
    })
    .refine((data) => data.password === data.passwordConfirmation, {
      message: t("index.error_passwords_mismatch"),
      path: ["passwordConfirmation"],
    });

type ResetPassFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: ResetPassFormValues = {
  password: "",
  passwordConfirmation: "",
};

export default function ResetPassForm({ setType }: AuthFormProps) {
  const t = useTranslations();
  const { resetPassword, clearState, isLoading, error, clearError } =
    usePasswordResetContext();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<ResetPassFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: ResetPassFormValues) {
    clearError();
    const result = await resetPassword(
      data.password,
      data.passwordConfirmation,
    );
    if (result.success) {
      clearState();
      setType("login");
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
        <h2 className="sm:text-2xl text-lg text-center font-bold text-gray-800">
          {t("index.new_password_title")}
        </h2>
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className=" font-medium text-gray-700">
                {t("index.new_password_label")}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder={t("index.enter_password_placeholder")}
                    className="w-full pe-12 ps-12 border-gray-300 rounded-lg h-12"
                    {...field}
                  />
                </FormControl>
                <Lock className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute end-3 top-1/2 transform -translate-y-1/2"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 cursor-pointer" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 cursor-pointer" />
                  )}
                </button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="passwordConfirmation"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className=" font-medium text-gray-700">
                {t("index.confirm_new_password_label")}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder={t("index.enter_password_again")}
                    className="w-full pe-12 ps-12 border-gray-300 rounded-lg h-12"
                    {...field}
                  />
                </FormControl>
                <Lock className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute end-3 top-1/2 transform -translate-y-1/2"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 cursor-pointer" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 cursor-pointer" />
                  )}
                </button>
              </div>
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
      </form>
    </Form>
  );
}
