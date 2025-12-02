"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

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

import { User, Mail, Phone, Lock, Eye, Camera } from "lucide-react";
import Image from "next/image";
import { useState, useRef } from "react";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    firstName: z.string().min(1, {
      message: t("index.error_first_name_required"),
    }),
    lastName: z.string().min(1, {
      message: t("index.error_family_name_required"),
    }),
    username: z
      .string()
      .min(3, {
        message: t("index.error_username_min"),
      })
      .regex(/^[a-zA-Z.]+$/, {
        message: t("index.error_username_format"),
      }),
    email: z.string().email({
      message: t("index.error_email_invalid"),
    }),
    phone: z.string().min(1, {
      message: t("index.error_phone_required"),
    }),
    password: z.string().optional(),
  });

type ProfileFormValues = z.infer<ReturnType<typeof createFormSchema>>;

export default function ProfileForm() {
  const t = useTranslations();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sample user data - replace with actual data from API
  const defaultValues: ProfileFormValues = {
    firstName: "Omar",
    lastName: "Noaman",
    username: "EX:Omar.Noaman",
    email: "0marnoaman@info.com",
    phone: "+964 750 123 4567",
    password: "",
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  function onSubmit(data: ProfileFormValues) {
    console.log("Profile data:", data);
    // Handle form submission here
    alert("Profile updated successfully!");
    router.push("/my-profile");
  }

  function handleCancel() {
    router.push("/my-profile");
  }

  return (
    <div className="bg-white p-6 rounded-lg border border-black/20">
      {/* Profile Header */}
      <div className="flex flex-col items-center gap-4 pb-6">
        <div className="relative">
          <div
            onClick={handleAvatarClick}
            className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors group relative"
          >
            {avatarPreview ? (
              <Image
                src={avatarPreview}
                alt="Profile"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-12 h-12 text-gray-400" />
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera className="w-6 h-6 text-white" />
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="hidden"
          />
        </div>
      </div>
      <h2 className="text-xl text-start font-semibold text-gray-900 mb-6">
        {t("index.edit_account")}
      </h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* First Name & Last Name Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    {t("index.first_name")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder="Ex:Omar"
                        className="w-full ps-12 border-gray-300 rounded-lg h-12"
                        {...field}
                      />
                    </FormControl>
                    <User className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium text-gray-700">
                    {t("index.last_name")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder="Ex:noaman"
                        className="w-full ps-12 border-gray-300 rounded-lg h-12"
                        {...field}
                      />
                    </FormControl>
                    <User className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Username */}
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  {t("index.username")}
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="EX:Omar.Noaman"
                      className="w-full ps-12 border-gray-300 rounded-lg h-12"
                      {...field}
                    />
                  </FormControl>
                  <User className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                </div>
                <FormMessage />
                <p className="text-xs text-gray-500 mt-1">
                  {t("index.username_hint")}
                </p>
              </FormItem>
            )}
          />

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  {t("index.email_address")}
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="EX:0marnoaman@info.com"
                      className="w-full ps-12 border-gray-300 rounded-lg h-12"
                      {...field}
                    />
                  </FormControl>
                  <Mail className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Phone Number */}
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  {t("index.phone_number")}
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="EX:+964 750 123 4567"
                      className="w-full ps-12 border-gray-300 rounded-lg h-12"
                      {...field}
                    />
                  </FormControl>
                  <Phone className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  {t("index.password")}
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder={t("index.enter_new_password")}
                      className="w-full pe-12 ps-12 border-gray-300 rounded-lg h-12"
                      {...field}
                    />
                  </FormControl>
                  <Lock className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Eye
                    className="absolute end-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  />
                </div>
                <FormMessage />
                <p className="text-xs text-gray-500 mt-1">
                  {t("index.password_hint")}
                </p>
              </FormItem>
            )}
          />

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4 flex-col">
            <Button
              type="submit"
              className="flex-1 h-auto text-white font-bold py-2 rounded-md transition-colors"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting
                ? t("index.saving")
                : t("index.save")}
            </Button>

            <Button
              type="button"
              onClick={handleCancel}
              variant="ghost"
              className="flex-1 h-auto font-bold py-2 rounded-md transition-colors border-gray-300 hover:bg-gray-50"
            >
              {t("index.cancel")}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
