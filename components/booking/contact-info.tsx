"use client";

import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import BookDialog from "./book-dialog";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    firstName: z.string().min(1, {
      message: t("index.error_first_name_required"),
    }),
    familyName: z.string().min(1, {
      message: t("index.error_family_name_required"),
    }),
    phoneNumber: z.string().min(1, {
      message: t("index.error_phone_required"),
    }),
    email: z
      .string()
      .email({
        message: t("index.error_email_invalid"),
      })
      .optional()
      .or(z.literal("")),
    bookForAnotherPerson: z.boolean(),
    otherPersonFirstName: z.string().optional(),
    otherPersonFamilyName: z.string().optional(),
    otherPersonPhone: z.string().optional(),
  });

type ContactFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: ContactFormValues = {
  firstName: "",
  familyName: "",
  phoneNumber: "",
  email: "",
  bookForAnotherPerson: false,
  otherPersonFirstName: "",
  otherPersonFamilyName: "",
  otherPersonPhone: "",
};

export default function ContactInfo() {
  const t = useTranslations();
  const [bookForAnother, setBookForAnother] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  function onSubmit(data: ContactFormValues) {
    console.log("Contact Info Data:", data);
    // Show success dialog
    setIsDialogOpen(true);
  }

  return (
    <div className="md:col-span-2 rounded-md shadow bg-white">
      <h3 className="p-4 border-b border-b-black/20 font-semibold text-gray-800">
        {t("index.contact_info")}
      </h3>

      {/* form fields */}
      <div className="p-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* First Name and Family Name Row */}
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      {t("index.first_name")}
                    </FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input
                          placeholder="مثال: عمر"
                          className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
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
                name="familyName"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      {t("index.family_name")}
                    </FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input
                          placeholder="مثال: نعمان"
                          className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                          {...field}
                        />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Phone Number */}
            <FormField
              control={form.control}
              name="phoneNumber"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="text-sm font-medium text-gray-700">
                    {t("index.phone_num")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder="رقم الموبايل"
                        className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                        {...field}
                      />
                    </FormControl>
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
                  <FormLabel className="text-sm font-medium text-gray-700">
                    {t("index.email")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="البريد الإلكتروني"
                        className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Book for Another Person Toggle */}
            <div className="flex items-center justify-between py-2">
              <label className="text-sm font-medium text-gray-700">
                {t("index.book_for_another_person")}
              </label>
              <button
                type="button"
                onClick={() => {
                  setBookForAnother(!bookForAnother);
                  form.setValue("bookForAnotherPerson", !bookForAnother);
                }}
                className={`relative bg-gray-200 inline-flex h-6 w-12 items-center rounded-full transition-colors `}
              >
                <span
                  className={`absolute h-5 w-5 transform rounded-full transition-transform ${
                    bookForAnother
                      ? "-translate-x-1 bg-blue-800"
                      : "-translate-x-6 bg-white"
                  }`}
                />
              </button>
            </div>

            {/* Additional Fields for Another Person */}
            {bookForAnother && (
              <div className="space-y-4 border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="otherPersonFirstName"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-sm font-medium text-gray-700">
                          {t("index.first_name")}
                        </FormLabel>
                        <div className="relative">
                          <FormControl>
                            <Input
                              placeholder="مثال: عمر"
                              className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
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
                    name="otherPersonFamilyName"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-sm font-medium text-gray-700">
                          {t("index.family_name")}
                        </FormLabel>
                        <div className="relative">
                          <FormControl>
                            <Input
                              placeholder="مثال: نعمان"
                              className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                              {...field}
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="otherPersonPhone"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-medium text-gray-700">
                        {t("index.phone_num")}
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            placeholder="رقم الموبايل"
                            className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                            {...field}
                          />
                        </FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* buttons */}
            <div className="flex justify-between">
              <Button className="rounded-full min-w-44 hover:bg-blue-200 bg-blue-200/50 transition-colors border-blue-800 border text-blue-800 h-auto py-3 px-8">
                {t("index.book_confirmation")}
              </Button>
              <Button
                variant={"ghost"}
                className="rounded-full border-blue-800 border text-blue-800 h-auto py-3 px-8"
              >
                {t("index.back")}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {/* Booking Success Dialog */}
      <BookDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        orderNumber="ABC123"
        totalAmount={320000.0}
      />
    </div>
  );
}
