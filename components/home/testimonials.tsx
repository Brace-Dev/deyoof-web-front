import { useTranslations } from "next-intl";
import TestimonialCarousel from "./testimonial-carousel";
import type { MarketingContent } from "@/types/marketing";

export default function Testimonials({ items }: { items: MarketingContent[] }) {
  const t = useTranslations();

  if (items.length === 0) return null;

  return (
    <div className="py-8 sm:py-10 md:py-12 lg:py-16 space-y-6 sm:space-y-8 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 sm:space-y-4">
          <h2 className="text-2xl sm:text-3xl lg:text-3xl font-bold text-gray-800">
            {t("index.customer_reviews_title")}
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium max-w-2xl mx-auto">
            {t("index.customer_reviews_desc")}
          </p>
        </div>
      </div>
      <div className="pb-4 sm:pb-6 mt-18">
        <TestimonialCarousel items={items} />
      </div>
    </div>
  );
}
