"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { useState } from "react";
import { Calendar } from "./ui/calendar";

interface DatePickersProps {
  dateFrom: Date | undefined;
  dateTo: Date | undefined;
  onDateFromChange: (date: Date | undefined) => void;
  onDateToChange: (date: Date | undefined) => void;
}

export default function DatePickers({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
}: DatePickersProps) {
  const t = useTranslations();
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const formatDate = (date: Date | undefined): string => {
    if (!date) return "";
    return date.toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const dateRangeText =
    dateFrom && dateTo
      ? `${formatDate(dateFrom)} — ${formatDate(dateTo)}`
      : dateFrom
        ? formatDate(dateFrom)
        : t("index.select_date");

  const nights =
    dateFrom && dateTo
      ? Math.round(
          (dateTo.getTime() - dateFrom.getTime()) / (1000 * 60 * 60 * 24),
        )
      : 0;

  const durationText =
    nights === 1
      ? t("index.one_night")
      : nights > 1
        ? t("index.multiple_nights", { nights })
        : null;

  const handleDateFromSelect = (date: Date | undefined) => {
    onDateFromChange(date);
    // Auto-adjust dateTo if it's before or equal to the new dateFrom
    if (date && dateTo && dateTo <= date) {
      const nextDay = new Date(date);
      nextDay.setDate(nextDay.getDate() + 1);
      onDateToChange(nextDay);
    }
  };

  const handleDateToSelect = (date: Date | undefined) => {
    onDateToChange(date);
    setIsOpen(false);
  };

  // date_to min is always day after date_from
  const dateToMinDate = dateFrom
    ? new Date(
        dateFrom.getFullYear(),
        dateFrom.getMonth(),
        dateFrom.getDate() + 1,
      )
    : new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="flex-1 flex flex-row justify-between gap-2 items-center">
            <div>
              <div className="flex gap-2">
                <Image
                  src="/icons/calendar-icon.svg"
                  alt=""
                  width={100}
                  height={100}
                  loading="lazy"
                  className="sm:w-3 w-3"
                />
                <h2 className="text-sm text-gray-500">
                  {t("index.select_date")}
                </h2>
              </div>
              <p className="ps-2 mt-2 text-sm">{dateRangeText}</p>
            </div>
            {durationText && (
              <div>
                <h2 className="text-sm text-gray-500">{t("index.duration")}</h2>
                <p className="text-muted-foreground text-xs">{durationText}</p>
              </div>
            )}
          </div>
        </div>
      </DialogTrigger>

      <DialogContent showCloseButton={false} className="bg-white sm:max-w-fit">
        <DialogHeader className="hidden">
          <DialogTitle>{t("index.date_from")}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Check-in Calendar */}
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-sm font-medium">{t("index.date_from")}</h3>
            <Calendar
              mode="single"
              defaultMonth={dateFrom || today}
              selected={dateFrom}
              onSelect={handleDateFromSelect}
              disabled={{ before: today }}
            />
          </div>

          {/* Check-out Calendar */}
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-sm font-medium">{t("index.date_to")}</h3>
            <Calendar
              mode="single"
              defaultMonth={dateTo || dateToMinDate}
              selected={dateTo}
              onSelect={handleDateToSelect}
              disabled={{ before: dateToMinDate }}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
