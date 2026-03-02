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

import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { AuthFormProps } from "./types/auth-form-types";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useAuth } from "@/hooks";
import { useState } from "react";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    email: z.string().min(1, {
      message: t("index.error_phone_or_email_required"),
    }),
    password: z.string().min(6, {
      message: t("index.error_password_min"),
    }),
  });

type LoginFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: LoginFormValues = {
  email: "",
  password: "",
};

export function LoginForm({ setType, onSuccess }: AuthFormProps) {
  const t = useTranslations();
  const { login, isLoading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: LoginFormValues) {
    clearError();
    const result = await login(data.email, data.password);
    if (result.success) {
      onSuccess?.();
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
          {t("index.login_title")}
        </h2>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className=" font-medium text-gray-700">
                {t("index.phone_or_email_label")}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    placeholder="EX: OmarNoaman@info.com"
                    className="w-full ps-12 border-gray-300 rounded-lg h-12"
                    {...field}
                  />
                </FormControl>
                <Mail className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
              <FormMessage className="" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className=" font-medium text-gray-700">
                {t("index.password_label")}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder={t("index.enter_password_placeholder")}
                    className="w-full pe-12 ps-12  border-gray-300 rounded-lg h-12"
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
              <FormMessage className="" />
            </FormItem>
          )}
        />

        {/* رابط نسيت كلمة المرور */}
        <div className=" text-sm">
          <Button
            type="button"
            onClick={() => setType("forget")}
            className="text-gray-600 p-0 h-auto was-validated bg-transparent hover:bg-transparent hover:text-gray-800 transition-colors"
          >
            {t("index.forgot_password")}
          </Button>
        </div>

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
          {isLoading ? t("index.logging_in") : t("index.login_title")}
        </Button>

        <div className="text-center mt-6 text-sm">
          <p className="text-gray-600">
            {t("index.no_account")}{" "}
            <Link
              href="/register"
              className="font-bold text-blue-600 transition-colors"
            >
              {t("index.create_new_account")}
            </Link>
          </p>
        </div>
      </form>
    </Form>
  );
}
