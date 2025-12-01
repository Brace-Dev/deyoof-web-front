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
import Link from "next/link";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import { useTranslations } from "next-intl";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    pin: z.string().min(4, {
      message: t("index.error_otp_min"),
    }),
  });

type LoginFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: LoginFormValues = {
  pin: "",
};

export default function OTPForm({ setType }: AuthFormProps) {
  const t = useTranslations();
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  function onSubmit(data: LoginFormValues) {
    console.log("بيانات تسجيل الدخول:", data);
    setType("reset");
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
        <div className="space-y-2">
          <h2 className="sm:text-2xl text-lg text-center font-bold text-gray-800">
            رمز التحقق{" "}
          </h2>
          <p className="text-center">
            يرجى إدخال الرمز الذي تلقيته عبر واتساب أو الرسائل القصيرة
          </p>
        </div>
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <InputOTP maxLength={6} {...field}>
                  <InputOTPGroup className="gap-6 justify-center mx-auto">
                    <InputOTPSlot
                      className="border rounded-md! w-14 h-10 mx-auto"
                      index={0}
                    />
                    <InputOTPSlot
                      className="border rounded-md! w-14 h-10 mx-auto"
                      index={1}
                    />
                    <InputOTPSlot
                      className="border rounded-md! w-14 h-10 mx-auto"
                      index={2}
                    />
                    <InputOTPSlot
                      className="border rounded-md! w-14 h-10 mx-auto"
                      index={3}
                    />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-auto text-white font-bold py-3 rounded-md text-lg transition-colors"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "جاري الإرسال..." : "تأكيد"}
        </Button>

        <div className="text-center mt-4 text-sm">
          <p className="text-gray-600">
            ليس لديك حساب؟{" "}
            <Link
              href="/register"
              className="font-bold text-blue-700 transition-colors"
            >
              أنشئ حساباً جديداً
            </Link>
          </p>
        </div>
      </form>
    </Form>
  );
}
