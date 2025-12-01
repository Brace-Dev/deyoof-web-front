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

import { Lock, Eye } from "lucide-react";
import Image from "next/image";
import { AuthFormProps } from "./types/auth-form-types";
import { useTranslations } from "next-intl";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    password: z.string().min(6, {
      message: t("index.error_password_min"),
    }),
    passwordConfirmation: z.string().min(6, {
      message: t("index.error_password_min"),
    }),
  });

type LoginFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: LoginFormValues = {
  password: "",
  passwordConfirmation: "",
};

export default function ResetPassForm({ setType }: AuthFormProps) {
  const t = useTranslations();
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  function onSubmit(data: LoginFormValues) {
    console.log("بيانات تسجيل الدخول:", data);
    setType("login");
    alert("تم إرسال البيانات بنجاح. تحقق من وحدة التحكم (Console).");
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
        <h2 className="sm:text-2xl text-lg text-center font-bold text-gray-800">
          كلمة المرور الجديدة{" "}
        </h2>
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className=" font-medium text-gray-700">
                كلمة المرورالجديدة{" "}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    type="password"
                    placeholder="أدخل كلمة المرور"
                    className="w-full pe-12 ps-12  border-gray-300 rounded-lg h-12"
                    {...field}
                  />
                </FormControl>
                <Lock className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Eye className="absolute end-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer" />
              </div>
              <FormMessage className="" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="passwordConfirmation"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className=" font-medium text-gray-700">
                تأكيد كلمة المرورالجديدة{" "}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    type="password"
                    placeholder="أدخل كلمة المرور"
                    className="w-full pe-12 ps-12  border-gray-300 rounded-lg h-12"
                    {...field}
                  />
                </FormControl>
                <Lock className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Eye className="absolute end-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer" />
              </div>
              <FormMessage className="" />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-auto text-white font-bold py-3 rounded-md text-lg transition-colors"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "جاري الارسال..." : "تأكيد"}
        </Button>
      </form>
    </Form>
  );
}
