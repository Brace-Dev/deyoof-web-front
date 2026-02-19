"use client";

import { useTranslations } from "next-intl";
import React, { useState, useEffect } from "react";
import { z } from "zod";
import { useUser } from "@/hooks/useUser";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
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
import { useCart } from "../cart/cart-context";
import { useCreateReservation } from "@/hooks/useCreateReservation";
import type { ReservationData, CreateReservationRequest } from "@/types/reservation";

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
    client_name: z.string().optional(),
    client_email: z.string().optional(),
    client_phone: z.string().optional(),
  });

type ContactFormValues = z.infer<ReturnType<typeof createFormSchema>>;

// Helper to split full name into first name and family name
const splitName = (fullName: string) => {
  const parts = fullName.trim().split(" ");
  const firstName = parts[0] || "";
  const familyName = parts.slice(1).join(" ") || "";
  return { firstName, familyName };
};

export default function ContactInfo() {
  const t = useTranslations();
  const [bookForAnother, setBookForAnother] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [reservationData, setReservationData] = useState<ReservationData | null>(null);

  const { user } = useUser();

  const {
    items,
    hotelId,
    checkInDate,
    checkOutDate,
    nights,
    clearCart,
  } = useCart();

  const { createReservation, isLoading } = useCreateReservation();

  // Compute default values based on user data
  const { firstName: userFirstName, familyName: userFamilyName } = user?.name
    ? splitName(user.name)
    : { firstName: "", familyName: "" };

  const defaultValues: ContactFormValues = {
    firstName: userFirstName,
    familyName: userFamilyName,
    phoneNumber: user?.phone || "",
    email: user?.email || "",
    bookForAnotherPerson: false,
    client_name: "",
    client_email: "",
    client_phone: "",
  };

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  // Reset form when user data hydrates from localStorage
  useEffect(() => {
    if (user) {
      const { firstName, familyName } = user.name
        ? splitName(user.name)
        : { firstName: "", familyName: "" };
      form.reset({
        ...form.getValues(),
        firstName,
        familyName,
        phoneNumber: user.phone || "",
        email: user.email || "",
      });
    }
  }, [user, form]);

  async function onSubmit(data: ContactFormValues) {
    console.log("Contact Info Data:", data);

    // Validate cart has items
    if (items.length === 0) {
      toast.error(t("index.error_cart_empty") || "Cart is empty");
      return;
    }

    // Validate hotel info exists
    if (!hotelId || !checkInDate || !checkOutDate) {
      toast.error(t("index.error_booking_info_missing") || "Booking information is missing");
      return;
    }

    // Build the reservation request
    const reservationRequest: CreateReservationRequest = {
      hotel_id: hotelId,
      rooms: items.map((item) => ({
        id: parseInt(item.id, 10),
        quantity: item.quantity,
      })),
      nights: nights,
      check_in_date: checkInDate,
      check_out_date: checkOutDate,
      client_name: data.bookForAnotherPerson ? data.client_name : `${data.firstName} ${data.familyName}`,
      client_email: data.bookForAnotherPerson ? data.client_email : data.email,
      client_phone: data.bookForAnotherPerson ? data.client_phone : data.phoneNumber,
    };

    // Call the API
    const result = await createReservation(reservationRequest);

    if (result) {
      setReservationData(result);
      setIsDialogOpen(true);
      // Clear cart after successful booking
      clearCart();
    } else {
      toast.error(t("index.error_reservation_failed") || "Failed to create reservation");
    }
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
                          placeholder={t("index.example_first_name")}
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
                          placeholder={t("index.example_family_name")}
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
                        placeholder={t("index.mobile_number_placeholder")}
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
                        placeholder={t("index.email_placeholder")}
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
                      ? "rtl:-translate-x-1 translate-x-6 bg-blue-800"
                      : "rtl:-translate-x-6 translate-x-1 bg-white"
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
                    name="client_name"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-sm font-medium text-gray-700">
                          {t("index.first_name")}
                        </FormLabel>
                        <div className="relative">
                          <FormControl>
                            <Input
                              placeholder={t("index.example_first_name")}
                              className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                              {...field}
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* <FormField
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
                              placeholder={t("index.example_family_name")}
                              className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                              {...field}
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  /> */}
                </div>

                <FormField
                  control={form.control}
                  name="client_phone"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-medium text-gray-700">
                        {t("index.phone_num")}
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            placeholder={t("index.mobile_number_placeholder")}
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
                  name="client_email"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-medium text-gray-700">
                        {t("index.email")}
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            placeholder={t("index.email_placeholder")}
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
              <Button
                type="submit"
                disabled={isLoading}
                className="rounded-full min-w-44 hover:bg-blue-200 bg-blue-200/50 transition-colors border-blue-800 border text-blue-800 h-auto py-3 px-8"
              >
                {isLoading ? t("index.loading") : t("index.book_confirmation")}
              </Button>
              <Button
                variant={"ghost"}
                type="button"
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
        reservationId={reservationData?.id}
        orderNumber={reservationData?.name || ""}
        totalAmount={reservationData?.total_amount || 0}
      />
    </div>
  );
}
