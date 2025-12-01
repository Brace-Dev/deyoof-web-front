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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Lock,
  Eye,
  User,
  Pen,
} from "lucide-react";
import AuthDialog from "./auth-dialog";
import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";

const usernameRegex = /^[a-zA-Z.]+$/;

const createFormSchema = (t: (key: string) => string) =>
  z
    .object({
      companyName: z.string().min(1, {
        message: t("index.error_company_name_required"),
      }),
      licenseNumber: z.string().optional(),
      username: z
        .string()
        .min(3, {
          message: t("index.error_username_min"),
        })
        .regex(usernameRegex, {
          message: t("index.error_username_format"),
        }),
      email: z.string().email({
        message: t("index.error_email_invalid"),
      }),
      phoneNumber: z.string().regex(/^\+?[0-9\s-]{10,20}$/, {
        message: t("index.error_phone_invalid"),
      }),
      password: z.string().min(6, {
        message: t("index.error_password_min"),
      }),
      confirmPassword: z.string().min(6, {
        message: t("index.error_confirm_password_required"),
      }),
      agreeTerms: z.boolean().refine((val) => val === true, {
        message: t("index.error_terms_required"),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("index.error_passwords_mismatch"),
      path: ["confirmPassword"],
    });

type RegisterFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: RegisterFormValues = {
  companyName: "",
  licenseNumber: "",
  username: "",
  email: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
  agreeTerms: false, // Add this with initial value false
};

export function RegisterForm() {
  const t = useTranslations();
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const handleLoginClick = useCallback(() => {
    // Example: Pass the LoginForm component and set the title
    // setAuthComponent(<LoginForm />);
    setIsAuthDialogOpen(true);
  }, []);
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  function onSubmit(data: RegisterFormValues) {
    // Exclude confirmPassword and agreeTerms before submission if needed
    console.log("بيانات التسجيل:", data);
    alert("تم إرسال بيانات التسجيل بنجاح. تحقق من وحدة التحكم (Console).");
  }

  // Helper state for toggling password visibility
  // const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="p-4 bg-white shadow-md border border-black/20 rounded-md">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* Placeholder for Profile Picture/Image Upload */}
          <div className="flex justify-center mb-6">
            <div className="relative w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center">
              {/* Using a placeholder circle as in the image */}
              <User className="w-12 h-12 text-gray-500" />
              <div className="absolute bottom-0 end-0 bg-white p-1 rounded-full border border-gray-300 cursor-pointer">
                {/* This pencil icon represents the edit/upload feature */}
                <Pen className="size-4" />
              </div>
            </div>
          </div>

          {/* Company Name and License Number fields on one line */}
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="companyName"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    اسم الشركة
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder="اسم الشركة"
                        className="w-full ps-3 border-gray-300 rounded-lg h-12"
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="licenseNumber"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    رقم الإجازة
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder="رقم الإجازة"
                        className="w-full ps-3 border-gray-300 rounded-lg h-12"
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Username field */}
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  اسم المستخدم
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="اسم المستخدم"
                      className="w-full ps-3 border-gray-300 rounded-lg h-12"
                      {...field}
                    />
                  </FormControl>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  يسمح فقط بالحروف ورمز النقطة (.), ممنوعاً بمسافة.
                </p>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email field */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  البريد الإلكتروني
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="البريد الإلكتروني"
                      className="w-full ps-3 border-gray-300 rounded-lg h-12"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Phone Number field */}
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  رقم الهاتف
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="EX: +964 750 123 4567"
                      className="w-full ps-3 border-gray-300 rounded-lg h-12"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password and Confirm Password fields on one line */}
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    كلمة المرور
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type="password" // Consider adding state to toggle visibility
                        placeholder="أدخل كلمة المرور"
                        className="w-full ps-10 border-gray-300 rounded-lg h-12"
                        {...field}
                      />
                    </FormControl>
                    <Lock className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Eye className="absolute end-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer" />
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    تأكيد كلمة المرور
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type="password" // Consider adding state to toggle visibility
                        placeholder="أدخل كلمة المرور"
                        className="w-full ps-10 border-gray-300 rounded-lg h-12"
                        {...field}
                      />
                    </FormControl>
                    <Lock className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Eye className="absolute end-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer" />
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Terms and Conditions Checkbox */}
          <FormField
            control={form.control}
            name="agreeTerms"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-2">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-gray-700 font-normal cursor-pointer">
                    أوافق على الشروط والأحكام وسياسة الخصوصية
                  </FormLabel>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600 h-auto text-white font-bold py-3 rounded-md text-lg transition-colors"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting
              ? "جاري إرسال رمز التحقق..."
              : "إرسال رمز التحقق"}
          </Button>
        </form>
      </Form>
      {/* Login Link */}
      <div className="text-center mt-6 text-sm">
        <p className="text-gray-600">
          لديك حساب؟{" "}
          {/* The image says 'تسجيل الدخول' (Login) which matches switching to the Login form */}
          <Button
            type="button"
            variant={"ghost"}
            onClick={handleLoginClick}
            className="font-bold hover:bg-transparent p-0 w-auto h-auto transition-colors"
          >
            تسجيل الدخول
          </Button>
        </p>
      </div>
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen}>
        {/* {authComponent} */}
      </AuthDialog>
    </div>
  );
}

// Export the component if it's meant to be the default export in its file
// export default RegisterForm;
