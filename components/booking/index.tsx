import { useTranslations } from "next-intl";
import ContactInfo from "./contact-info";
import BookingSummary from "./booking-summary";

export default function BookingComponent() {
  const t = useTranslations();
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">{t("index.guest_info")}</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <ContactInfo />
        <BookingSummary />
      </div>
    </div>
  );
}
