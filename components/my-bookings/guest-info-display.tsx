import React from "react";
import { useTranslations } from "next-intl";
import PaymentForm from "./payment-form";

type BookingStatus = "onrequest" | "accepted";

interface GuestInfoProps {
  firstName: string;
  familyName: string;
  phoneNumber: string;
  email?: string;
  otherPerson?: {
    firstName: string;
    familyName: string;
    phoneNumber: string;
  };
  status?: BookingStatus;
}

export default function GuestInfoDisplay({
  firstName,
  familyName,
  phoneNumber,
  email,
  otherPerson,
  status,
}: GuestInfoProps) {
  const t = useTranslations();

  return (
    <div className="col-span-2 space-y-4">
      <div className="rounded-md shadow bg-white">
        <h3 className="p-4 border-b border-b-black/20 font-semibold text-gray-800 ">
          {t("index.contact_info")}
        </h3>

        {/* Contact Information Display */}
        <div className="p-4 space-y-4">
          {/* First Name and Family Name Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                {t("index.name")}
              </label>
              <div className="">{firstName + " " + familyName}</div>
            </div>
          </div>

          {/* Phone Number */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              {t("index.phone_num")}
            </label>
            <div className="">{phoneNumber}</div>
          </div>

          {/* Email */}
          {email && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                {t("index.email")}
              </label>
              <div className="">{email}</div>
            </div>
          )}

          {/* Booked for Another Person Section */}
          {otherPerson && (
            <div className="space-y-4 border-gray-200">
              <div className="flex items-center justify-between py-2">
                <label className="text-sm font-medium text-gray-700">
                  {t("index.book_for_another_person")}
                </label>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      {t("index.name")}
                    </label>
                    <div className="">
                      {otherPerson.firstName + " " + otherPerson.familyName}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    {t("index.phone_num")}
                  </label>
                  <div className="">{otherPerson.phoneNumber}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Conditional Payment Form */}
      {status === "accepted" && (
        <div className="">
          <PaymentForm />
        </div>
      )}
    </div>
  );
}
