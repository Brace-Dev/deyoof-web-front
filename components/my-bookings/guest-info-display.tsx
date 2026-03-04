import { useTranslations } from "next-intl";

interface GuestInfoProps {
  firstName: string;
  familyName: string;
  phoneNumber: string;
  email?: string;
  otherPerson?: {
    name: string;
    phone: string;
    email: string;
    family: { name: string }[];
  };
}

export default function GuestInfoDisplay({
  firstName,
  familyName,
  phoneNumber,
  email,
  otherPerson,
}: GuestInfoProps) {
  const t = useTranslations();

  return (
    <div className="md:col-span-2 space-y-4">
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
                {t("index.leader_name")}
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
              {/* <div className="flex items-center justify-between py-2">
                <label className="text-sm font-medium text-gray-700">
                  {t("index.book_for_another_person")}
                </label>
                <button
                  type="button"
                  disabled={otherPerson ? false : true}
                  className={`relative bg-gray-200 inline-flex h-6.5 w-12 items-center rounded-full transition-colors `}
                >
                  <span
                    className={`absolute h-5 w-5 transform rounded-full transition-transform ${
                      otherPerson
                        ? "-translate-x-1 bg-gray-400"
                        : "-translate-x-6 bg-white"
                    }`}
                  />
                </button>
              </div> */}

              <div className="space-y-4">
                {/* <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      {t("index.passenger_name")}
                    </label>
                    <div className="">{otherPerson.name}</div>
                  </div>
                </div> */}
                {otherPerson.family && otherPerson.family.length > 0
                  ? otherPerson.family.map((el, index) => (
                      <div className="grid grid-cols-2 gap-4" key={index}>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">
                            {t("index.passenger_name")}
                          </label>
                          <div className="">{el.name}</div>
                        </div>
                      </div>
                    ))
                  : null}

                {/* <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    {t("index.phone_num")}
                  </label>
                  <div className="">{otherPerson.phone}</div>
                </div> */}

                {/* <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    {t("index.email")}
                  </label>
                  <div className="">{otherPerson.email}</div>
                </div> */}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
