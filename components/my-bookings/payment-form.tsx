"use client";

import { useTranslations } from "next-intl";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    cardNumber: z
      .string()
      .min(13, { message: t("index.error_card_number_invalid") })
      .max(19),
    expiry: z.string().regex(/^(0[1-9]|1[0-2])\/[0-9]{2}$/, {
      message: t("index.error_expiry_invalid"),
    }),
    cvc: z
      .string()
      .min(3, { message: t("index.error_cvc_invalid") })
      .max(4),
    country: z.string().min(1, { message: t("index.error_country_required") }),
    postalCode: z
      .string()
      .min(1, { message: t("index.error_postal_code_required") }),
  });

type PaymentFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: PaymentFormValues = {
  cardNumber: "",
  expiry: "",
  cvc: "",
  country: "",
  postalCode: "",
};

export default function PaymentForm() {
  const t = useTranslations();

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  function onSubmit(data: PaymentFormValues) {
    console.log("Payment Data:", data);
    // Handle payment submission
  }

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  // Format expiry date
  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{t("index.payment_details")}</h3>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="p-4 border-t border-gray-200 rounded-md shadow bg-white">
            {/* Card Number */}
            <FormField
              control={form.control}
              name="cardNumber"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="text-sm font-medium text-gray-700">
                    {t("index.card_number")}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder="1234 1234 1234 1234"
                        className="w-full ps-4 pe-20 border-gray-300 rounded-lg h-auto py-3"
                        {...field}
                        onChange={(e) => {
                          const formatted = formatCardNumber(e.target.value);
                          field.onChange(formatted);
                        }}
                        maxLength={19}
                      />
                    </FormControl>
                    {/* Card Brand Icons */}
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 flex gap-1">
                      <div className="w-8 h-5 bg-blue-600 rounded flex items-center justify-center text-[8px] text-white font-bold">
                        VISA
                      </div>
                      <div className="w-8 h-5 bg-red-600 rounded flex items-center justify-center">
                        <div className="flex gap-0.5">
                          <div className="w-2 h-2 rounded-full bg-red-500" />
                          <div className="w-2 h-2 rounded-full bg-orange-500" />
                        </div>
                      </div>
                      <div className="w-8 h-5 bg-blue-500 rounded" />
                    </div>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Expiry and CVC Row */}
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="expiry"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      {t("index.expiry")}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="MM/YY"
                        className="w-full ps-4 border-gray-300 rounded-lg h-auto py-3"
                        {...field}
                        onChange={(e) => {
                          const formatted = formatExpiry(e.target.value);
                          field.onChange(formatted);
                        }}
                        maxLength={5}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cvc"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      {t("index.cvc")}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="CVC"
                        type="text"
                        className="w-full ps-4 border-gray-300 rounded-lg h-auto py-3"
                        {...field}
                        maxLength={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Country and Postal Code Row */}
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      {t("index.country")}
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full border-gray-300 rounded-lg h-auto py-3">
                          <SelectValue placeholder={t("index.country")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="iraq">Iraq</SelectItem>
                        <SelectItem value="jordan">Jordan</SelectItem>
                        <SelectItem value="egypt">Egypt</SelectItem>
                        <SelectItem value="uae">UAE</SelectItem>
                        <SelectItem value="saudi">Saudi Arabia</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="postalCode"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      {t("index.postal_code")}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="00210"
                        className="w-full ps-4 border-gray-300 rounded-lg h-auto py-3"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <div className="p-4 border-t border-gray-200 rounded-md shadow bg-white">
            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-blue-800 hover:bg-blue-900 text-white rounded h-auto py-2 text-base font-semibold"
            >
              {t("index.pay_now")}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
