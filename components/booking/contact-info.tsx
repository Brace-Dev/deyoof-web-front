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
import type {
  ReservationData,
  CreateReservationRequest,
} from "@/types/reservation";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    fullName: z.string().min(1, {
      message: t("index.error_name_required"), // Ensure this key exists in your locales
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
  });

type ContactFormValues = z.infer<ReturnType<typeof createFormSchema>>;

export default function ContactInfo() {
  const t = useTranslations();
  const [bookForAnother, setBookForAnother] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [reservationData, setReservationData] =
    useState<ReservationData | null>(null);

  const { user } = useUser();
  const { items, hotelId, checkInDate, checkOutDate, nights, clearCart } =
    useCart();
  const { createReservation, isLoading } = useCreateReservation();

  const defaultValues: ContactFormValues = {
    fullName: user?.name || "",
    phoneNumber: user?.phone || "",
    email: user?.email || "",
    bookForAnotherPerson: false,
    client_name: "",
  };

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  useEffect(() => {
    if (user) {
      form.reset({
        ...form.getValues(),
        fullName: user.name || "",
        phoneNumber: user.phone || "",
        email: user.email || "",
      });
    }
  }, [user, form]);

  async function onSubmit(data: ContactFormValues) {
    if (items.length === 0 || !hotelId || !checkInDate || !checkOutDate) {
      toast.error(t("index.error_booking_info_missing"));
      return;
    }

    const reservationRequest: CreateReservationRequest = {
      hotel_id: hotelId,
      rooms: items.map((item) => ({
        id: parseInt(item.id, 10),
        quantity: item.quantity,
      })),
      nights: nights,
      check_in_date: checkInDate,
      check_out_date: checkOutDate,
      // If booking for another, use client_name, otherwise use user's fullName
      client_name: data.bookForAnotherPerson ? data.client_name : data.fullName,
      // ALWAYS use the primary user's contact info for the backend
      client_email: data.email,
      client_phone: data.phoneNumber,
    };

    const result = await createReservation(reservationRequest);

    if (result) {
      setReservationData(result);
      setIsDialogOpen(true);
      clearCart();
    } else {
      toast.error(t("index.error_reservation_failed"));
    }
  }

  return (
    <div className="md:col-span-2 rounded-md shadow bg-white">
      <h3 className="p-4 border-b border-b-black/20 font-semibold text-gray-800">
        {t("index.contact_info")}
      </h3>

      <div className="p-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Combined Full Name */}
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="text-sm font-medium text-gray-700">
                    {t("index.full_name")}
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t("index.example_full_name")}
                      className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Phone and Email (User Data) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      {t("index.phone_num")}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("index.mobile_number_placeholder")}
                        className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      {t("index.email")}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder={t("index.email_placeholder")}
                        className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Book for Another Person Toggle */}
            <div className="flex items-center justify-between py-2">
              <label className="text-sm font-medium text-gray-700">
                {t("index.book_for_another_person")}
              </label>
              <button
                type="button"
                onClick={() => {
                  const newValue = !bookForAnother;
                  setBookForAnother(newValue);
                  form.setValue("bookForAnotherPerson", newValue);
                }}
                className="relative bg-gray-200 inline-flex h-6 w-12 items-center rounded-full transition-colors"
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

            {/* Only Name Field for Another Person */}
            {bookForAnother && (
              <div className="space-y-4  border-gray-100">
                <FormField
                  control={form.control}
                  name="client_name"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-medium text-gray-700">
                        {t("index.guest_full_name")}
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder={t("index.example_guest_full_name")}
                          className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            <div className="flex justify-between pt-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="rounded-full min-w-44 hover:bg-blue-200 bg-blue-200/50 transition-colors border-blue-800 border text-blue-800 h-auto py-3 px-8"
              >
                {isLoading ? t("index.loading") : t("index.book_confirmation")}
              </Button>
              <Button
                variant="ghost"
                type="button"
                className="rounded-full border-blue-800 border text-blue-800 h-auto py-3 px-8"
              >
                {t("index.back")}
              </Button>
            </div>
          </form>
        </Form>
      </div>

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
