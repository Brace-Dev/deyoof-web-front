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
import { Textarea } from "@/components/ui/textarea";

import { Building2, Mail, FileText, MessageSquare, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { api } from "@/lib/api";

const createFormSchema = (t: (key: string) => string) =>
  z.object({
    companyName: z.string().min(1, {
      message: t("contact.error_company_required"),
    }),
    email: z.string().email({
      message: t("contact.error_email_invalid"),
    }),
    subject: z.string().min(1, {
      message: t("contact.error_subject_required"),
    }),
    message: z.string().min(10, {
      message: t("contact.error_message_min"),
    }),
  });

type ContactFormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: ContactFormValues = {
  companyName: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const t = useTranslations();
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: ContactFormValues) {
    try {
      await api.post("contact-us", {
        name: data.companyName,
        email: data.email,
        subject: data.subject,
        message: data.message,
      });
      toast.success(t("contact.success_message"));
      form.reset();
    } catch {
      toast.error(t("contact.error_message"));
    }
  }

  const isSubmitting = form.formState.isSubmitting;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="font-medium text-gray-700">
                {t("contact.company_name")}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    placeholder={t("contact.company_name")}
                    className="w-full ps-12 border-gray-300 rounded-lg h-auto"
                    {...field}
                  />
                </FormControl>
                <Building2 className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="font-medium text-gray-700">
                {t("contact.email")}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    type="email"
                    placeholder={t("index.example_email")}
                    className="w-full ps-12 border-gray-300 rounded-lg h-auto"
                    {...field}
                  />
                </FormControl>
                <Mail className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="font-medium text-gray-700">
                {t("contact.subject")}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    placeholder={t("contact.subject")}
                    className="w-full ps-12 border-gray-300 rounded-lg h-auto"
                    {...field}
                  />
                </FormControl>
                <FileText className="absolute start-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="font-medium text-gray-700">
                {t("contact.message")}
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Textarea
                    placeholder={t("contact.message")}
                    className="w-full ps-12 border-gray-300 rounded-lg min-h-[120px] resize-none"
                    {...field}
                  />
                </FormControl>
                <MessageSquare className="absolute start-3 top-4 h-5 w-5 text-gray-400" />
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="md:w-40 w-full h-auto text-white font-bold py-3 rounded-md px-8 transition-colors"
          >
            {isSubmitting && <Loader2 className="animate-spin me-2 h-4 w-4" />}
            {t("contact.send")}
          </Button>
        </div>
      </form>
    </Form>
  );
}
