"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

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
import { Skeleton } from "@/components/ui/skeleton";

import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Camera,
  Loader2,
  Building,
} from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { useCompanyProfile } from "@/hooks";
import { useAuthActions } from "@/lib/auth-store";
import { updateCompanyProfile } from "@/components/company/api";
import type { UpdateProfileRequest } from "@/types/company";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    firstName: z.string().min(1, {
      message: t("index.error_first_name_required"),
    }),
    lastName: z.string().min(1, {
      message: t("index.error_family_name_required"),
    }),
    name: z.string().min(1, {
      message: t("index.error_company_required"),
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

// Helper to split name into first and last name
function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: "" };
  }
  const firstName = parts[0];
  const lastName = parts.slice(1).join(" ");
  return { firstName, lastName };
}

export default function ProfileForm() {
  const t = useTranslations();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { profile, isLoading, error } = useCompanyProfile();
  const { setPendingEmailChange } = useAuthActions();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues: {
      firstName: "",
      lastName: "",
      name: "",
      email: "",
      phone: "",
      password: "",
    },
    mode: "onChange",
  });

  // Update form values when profile data is loaded
  useEffect(() => {
    if (profile) {
      const { firstName, lastName } = splitName(profile.name);
      form.reset({
        firstName,
        lastName,
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        password: "",
      });
    }
  }, [profile, form]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(data: ProfileFormValues) {
    setIsSubmitting(true);

    try {
      const payload: UpdateProfileRequest = {
        first_name: data.firstName,
        last_name: data.lastName,
        name: data.name,
        email: data.email,
        phone: data.phone,
      };

      if (logoFile) {
        payload.logo = logoFile;
      }

      if (data.password && data.password.trim() !== "") {
        payload.password = data.password;
      }

      // Check if email is being changed
      const emailChanged = profile?.email !== data.email;

      const response = await updateCompanyProfile(payload);

      if (response.success) {
        if (emailChanged) {
          // Store new email and redirect to OTP verification
          setPendingEmailChange(data.email);
          toast.info(t("index.verify_new_email"));
          router.push("/my-profile/verify-email");
        } else {
          toast.success(t("index.profile_updated_success"));
          router.push("/my-profile");
        }
      } else {
        toast.error(response.message || t("index.profile_update_failed"));
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : t("index.profile_update_failed"),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleCancel() {
    router.push("/my-profile");
  }

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-lg border border-black/20">
        <div className="flex flex-col items-center gap-4 pb-6">
          <Skeleton className="w-24 h-24 rounded-full" />
        </div>
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg border border-black/20">
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-red-500">{error}</p>
          <Button
            onClick={() => router.push("/my-profile")}
            variant="outline"
            className="mt-4"
          >
            {t("index.go_back")}
          </Button>
        </div>
      </div>
    );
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
            {profile?.logo || avatarPreview ? (
              <Image
                // Prioritize the local preview if the user just picked a file,
                // otherwise show the existing profile logo.
                src={avatarPreview || profile?.logo || ""}
                alt="Profile"
                width={96}
                height={96}
                className="w-full h-full object-cover"
                loading="eager"
                unoptimized={!!avatarPreview} // Helpful for base64/blob previews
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
      <h2 className="sm:text-xl text-lg text-start font-semibold text-gray-900 mb-6">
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
                        placeholder={t("index.example_first_name")}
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
                        placeholder={t("index.example_family_name")}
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

          {/* Company Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-gray-700">
                  {t("index.company_name")}
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder={t("index.company_name")}
                      className="w-full ps-12 border-gray-300 rounded-lg h-12"
                      {...field}
                    />
                  </FormControl>
                  <Building className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                </div>
                <FormMessage />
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
                      placeholder={t("index.example_email")}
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
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  {t("index.saving")}
                </>
              ) : (
                t("index.save")
              )}
            </Button>

            <Button
              type="button"
              onClick={handleCancel}
              variant="ghost"
              className="flex-1 h-auto font-bold py-2 rounded-md transition-colors border-gray-300 hover:bg-gray-50"
              disabled={isSubmitting}
            >
              {t("index.cancel")}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
