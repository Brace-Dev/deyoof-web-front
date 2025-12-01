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

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    identifier: z.string().min(1, {
      message: t("index.error_phone_or_email_required"),
    }),
  });

type ForgetPasswordFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: ForgetPasswordFormValues = {
  identifier: "",
};

export function ForgetPasswordForm({ setType }: AuthFormProps) {
  const t = useTranslations();
  const form = useForm<ForgetPasswordFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  function onSubmit(data: ForgetPasswordFormValues) {
    console.log("بيانات استعادة كلمة المرور:", data);
    setType("otp");

    alert(
      `تم طلب إعادة تعيين كلمة المرور للمعرف: ${data.identifier}. تحقق من وحدة التحكم (Console).`
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="border-b border-black/20 pb-2">
          <Image
            src="/imgs/logo.svg"
            alt=""
            width={1000}
            height={1000}
            className="w-24 mx-auto"
          />
        </div>
        <h2 className="sm:text-2xl text-lg font-bold text-gray-800">
          نسيت كلمة المرور
        </h2>

        <FormField
          control={form.control}
          name="identifier"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className=" font-medium text-gray-700">
                رقم الهاتف او البريد الإلكتروني
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    placeholder="أدخل رقم الهاتف أو عنوان البريد الإلكتروني"
                    className="w-full ps-12 border-gray-300 rounded-lg h-12 text-right" // Align text to right (RTL)
                    {...field}
                  />
                </FormControl>
                <Mail className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
              <FormMessage className="text-right" />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-auto text-white font-bold py-3 rounded-md text-lg transition-colors"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "جاري الإرسال..." : "متابعة"}
        </Button>

        <div className="text-center mt-4 text-sm">
          <p className="text-gray-600">
            غيرت رأيك؟{" "}
            <Button
              onClick={() => setType("login")}
              className="font-bold p-0 h-auto bg-transparent hover:bg-transparent text-blue-600"
            >
              تسجيل الدخول
            </Button>
          </p>
        </div>
      </form>
    </Form>
  );
}
