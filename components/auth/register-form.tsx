/* eslint-disable @next/next/no-img-element */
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
// import { Checkbox } from "@/components/ui/checkbox";
import { Lock, Eye, EyeOff, User, Pen } from "lucide-react";
import AuthDialog from "./auth-dialog";
import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useAuth, useUser } from "@/hooks";
import { useAuthActions } from "@/lib/auth-store";
import { RegisterOTPForm } from "./register-otp-form";

const createFormSchema = (t: (key: string) => string) => {
  // Regex to allow English letters, numbers, and standard punctuation, but block Arabic
  const englishOnly = /^[a-zA-Z0-9\s.,@!#$%&'*+/=?^_`{|}~-]*$/;

  return z
    .object({
      image: z.any().optional(),
      name: z
        .string()
        .min(1, { message: t("index.error_name_required") })
        .regex(englishOnly, { message: t("index.error_english_only") }),
      first_name: z
        .string()
        .min(1, { message: t("index.error_first_name_required") })
        .regex(englishOnly, { message: t("index.error_english_only") }),
      last_name: z
        .string()
        .min(1, { message: t("index.error_last_name_required") })
        .regex(englishOnly, { message: t("index.error_english_only") }),
      email: z.string().email({
        message: t("index.error_email_invalid"),
      }),
      phone: z.string().regex(/^\+?[0-9\s-]{10,20}$/, {
        message: t("index.error_phone_invalid"),
      }),
      address: z
        .string()
        .min(1, { message: t("index.error_address_required") })
        .regex(englishOnly, { message: t("index.error_english_only") }),
      commercial_register: z
        .string()
        .min(1, { message: t("index.error_commercial_register_required") })
        .regex(englishOnly, { message: t("index.error_english_only") }),
      password: z.string().min(6, {
        message: t("index.error_password_min"),
      }),
      confirmPassword: z.string().min(6, {
        message: t("index.error_confirm_password_required"),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("index.error_passwords_mismatch"),
      path: ["confirmPassword"],
    });
};

type RegisterFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: RegisterFormValues = {
  image: undefined,
  name: "",
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  commercial_register: "",
  address: "",
};

export function RegisterForm() {
  const t = useTranslations();
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const { register, isLoading } = useAuth();
  const { hasPendingVerification } = useUser();
  const { clearPendingVerification } = useAuthActions();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    return () => {
      clearPendingVerification();
    };
  }, [clearPendingVerification]);

  const handleLoginClick = useCallback(() => {
    setIsAuthDialogOpen(true);
  }, []);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: RegisterFormValues) {
    const formData = new FormData();
    if (data.image) {
      formData.append("image", data.image);
    }
    formData.append("name", data.name);
    formData.append("first_name", data.first_name);
    formData.append("last_name", data.last_name);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("password", data.password);
    formData.append("commercial_register", data.commercial_register);
    formData.append("address", data.address);
    const result = await register(formData);

    if (result.success) {
      form.reset();
      setShowOTP(true);
    }
  }

  const handleVerificationSuccess = () => {
    setShowOTP(false); // Switch back from OTP view to Register view
    setIsAuthDialogOpen(true); // Now the dialog will be visible in the Register view
  };
  // Show OTP form after successful registration
  if (showOTP || hasPendingVerification) {
    return (
      <RegisterOTPForm
        onBack={() => {
          setShowOTP(false);
          clearPendingVerification(); // Add this line to reset the global state
        }}
        onSuccess={() => handleVerificationSuccess()}
      />
    );
  }

  return (
    <div className="p-4 bg-white shadow-md border border-black/20 rounded-md">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* Placeholder for Profile Picture/Image Upload */}
          <div className="flex justify-center mb-6">
            <FormField
              control={form.control}
              name="image"
              render={({ field: { value, onChange, ...fieldProps } }) => (
                <FormItem className="flex flex-col items-center justify-center mb-6">
                  <FormControl>
                    <div className="relative">
                      <label
                        htmlFor="profile-upload"
                        className="relative w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 hover:border-teal-500 transition-all"
                      >
                        {value ? (
                          <img
                            src={URL.createObjectURL(value)}
                            alt="Profile preview"
                            className="w-full h-full object-cover  rounded-full"
                          />
                        ) : (
                          <User className="w-12 h-12 text-gray-500" />
                        )}

                        <div className="absolute bottom-0 end-0 z-10 bg-white p-1.5 rounded-full border border-gray-300 shadow-sm">
                          <Pen className="size-3.5 text-gray-600" />
                        </div>
                      </label>
                      <Input
                        {...fieldProps}
                        id="profile-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) onChange(file);
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Name field */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    {t("index.name_label")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder={t("index.name_label")}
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
              name="commercial_register"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    {t("index.commercial_register_label")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder={t("index.commercial_register_placeholder")}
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
          {/* First Name and Last Name fields on one line */}
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="first_name"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    {t("index.first_name_label")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder={t("index.first_name_label")}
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
              name="last_name"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    {t("index.last_name_label")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder={t("index.last_name_label")}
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
          {/* address field */}
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  {t("index.address_label")}
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder={t("index.address_placeholder")}
                      className="w-full ps-3 border-gray-300 rounded-lg h-12"
                      {...field}
                    />
                  </FormControl>
                </div>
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
                  {t("index.email_label")}
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder={t("index.email_label")}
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
            name="phone"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  {t("index.phone_label")}
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder={t("index.phone_placeholder")}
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
                    {t("index.password_label")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type={showPassword ? "text" : "password"} // Consider adding state to toggle visibility
                        placeholder={t("index.enter_password_placeholder")}
                        className="w-full ps-10 border-gray-300 rounded-lg h-12"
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
              name="confirmPassword"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    {t("index.confirm_password_label")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type={showConfirmPassword ? "text" : "password"} // Consider adding state to toggle visibility
                        placeholder={t("index.enter_password_placeholder")}
                        className="w-full ps-10 border-gray-300 rounded-lg h-12"
                        {...field}
                      />
                    </FormControl>
                    <Lock className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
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
          </div>

          {/* Terms and Conditions Checkbox - Commented out for now */}
          {/* <FormField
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
          /> */}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600 h-auto text-white font-bold py-3 rounded-md text-lg transition-colors"
            disabled={isLoading}
          >
            {isLoading ? t("index.sending_otp") : t("index.send_otp")}
          </Button>
        </form>
      </Form>
      {/* Login Link */}
      <div className="text-center mt-6 text-sm">
        <p className="text-gray-600">
          {t("index.have_account")}{" "}
          {/* The image says 'تسجيل الدخول' (Login) which matches switching to the Login form */}
          <Button
            type="button"
            variant={"ghost"}
            onClick={handleLoginClick}
            className="font-bold hover:bg-transparent p-0 w-auto h-auto transition-colors"
          >
            {t("index.login_title")}
          </Button>
        </p>
      </div>
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </div>
  );
}

// Export the component if it's meant to be the default export in its file
// export default RegisterForm;
