"use client";

import { useTranslations } from "next-intl";
import React, { useState, useEffect } from "react";
import { z } from "zod";
import { useUser } from "@/hooks/useUser";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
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

// Helper to get Iraq time (UTC+3)
const getIraqDate = (offsetDays = 0) => {
  const date = new Date();
  const iraqTime = new Date(date.getTime() + 3 * 60 * 60 * 1000);
  iraqTime.setDate(iraqTime.getDate() + offsetDays);
  return iraqTime.toISOString().split("T")[0];
};

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    fullName: z.string().min(1, {
      message: t("index.error_name_required"),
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
    customers: z.array(
      z.object({
        name: z.string().min(1, { message: t("index.error_name_required") }),
      }),
    ),
  });

type ContactFormValues = z.infer<ReturnType<typeof createFormSchema>>;

export default function ContactInfo() {
  const t = useTranslations();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [reservationData, setReservationData] =
    useState<ReservationData | null>(null);

  const { user } = useUser();
  const { items, hotelId, checkInDate, checkOutDate, nights, clearCart } =
    useCart();
  const { createReservation, isLoading } = useCreateReservation();

  const defaultCheckIn = checkInDate || getIraqDate(0);
  const defaultCheckOut = checkOutDate || getIraqDate(1);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues: {
      fullName: "",
      phoneNumber: user?.phone || "",
      email: user?.email || "",
      bookForAnotherPerson: false,
      customers: [],
    },
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "customers",
  });

  const isBookingForAnother = form.watch("bookForAnotherPerson");

  useEffect(() => {
    if (user) {
      const currentFormValues = form.getValues();
      form.reset({
        ...currentFormValues, // Keep current toggle and customer data
        fullName: user.name || currentFormValues.fullName,
        phoneNumber: user.phone || currentFormValues.phoneNumber,
        email: user.email || currentFormValues.email,
      });
    }
    // Remove form from dependencies to prevent re-run loops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function onSubmit(data: ContactFormValues) {
    if (items.length === 0 || !hotelId) {
      toast.error(t("index.error_booking_info_missing"));
      return;
    }

    const reservationRequest: CreateReservationRequest = {
      hotel_id: hotelId,
      rooms: items.map((item) => ({
        id: parseInt(item.id, 10),
        quantity: item.quantity,
      })),
      nights: nights || 1,
      check_in_date: defaultCheckIn,
      check_out_date: defaultCheckOut,
      client_email: data.email ?? "",
      client_phone: data.phoneNumber,
      client_name: data.fullName,
      // CHANGE: If toggle is off, we pass undefined (effectively not passing customers)
      // Otherwise, we pass the mapped array.
      customers: data.bookForAnotherPerson
        ? data.customers.map((c) => ({ name: c.name }))
        : undefined,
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

  const toggleAnotherPerson = () => {
    // Get current state directly from form
    const currentValue = form.getValues("bookForAnotherPerson");
    const newValue = !currentValue;

    // Set the value without triggering a "watched" re-render loop
    form.setValue("bookForAnotherPerson", newValue, {
      shouldValidate: true,
      shouldDirty: true,
    });

    if (newValue) {
      // Only append if list is empty to prevent infinite additions
      if (fields.length === 0) {
        append({ name: "" });
      }
    } else {
      // Clear fields when turning off
      form.setValue("customers", []);
    }
  };

  return (
    <div className="md:col-span-2 rounded-md shadow bg-white">
      <h3 className="p-4 border-b border-b-black/20 font-semibold text-gray-800">
        {t("index.contact_info")}
      </h3>

      <div className="p-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="text-sm font-medium text-gray-700">
                    {t("index.leader_name")}
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t("index.leader_name")}
                      className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                        className="w-full ps-4 border-gray-300 rounded-lg h-auto py-2"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <label className="text-sm font-medium text-gray-700">
                {t("index.book_for_another_person")}
              </label>
              <button
                type="button"
                onClick={toggleAnotherPerson}
                className="relative bg-gray-200 inline-flex h-6 w-12 items-center rounded-full transition-colors"
              >
                <span
                  className={`absolute h-5 w-5 transform rounded-full transition-transform ${
                    isBookingForAnother
                      ? "rtl:-translate-x-1 translate-x-6 bg-blue-800"
                      : "rtl:-translate-x-6 translate-x-1 bg-white"
                  }`}
                />
              </button>
            </div>

            {isBookingForAnother && (
              <div className="space-y-4 border-t pt-4">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-end gap-2">
                    <FormField
                      control={form.control}
                      name={`customers.${index}.name`}
                      render={({ field }) => (
                        <FormItem className="flex-1 space-y-2">
                          <FormLabel className="text-sm font-medium text-gray-700">
                            {t("index.guest_full_name")} {index + 1}
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder={t("index.example_guest_full_name")}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() => remove(index)}
                        className="mb-1"
                      >
                        ×
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => append({ name: "" })}
                  className="mt-2 text-blue-800 border-blue-800"
                >
                  + {t("index.add_another_guest")}
                </Button>
              </div>
            )}

            <div className="flex justify-between pt-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="rounded-full min-w-44 bg-blue-800 text-white h-auto py-3 px-8"
              >
                {isLoading ? t("index.loading") : t("index.book_confirmation")}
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
