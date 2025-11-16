import { useTranslations } from "next-intl";
import TestimonialCarousel from "./testimonial-carousel";

export default function Testimonials() {
  const t = useTranslations();
  return (
    <div className="md:py-10 sm:py-6 py-4 space-y-6">
      <div className="container mx-auto">
        <div className=" text-center space-y-4">
          <h2 className="text-3xl font-bold text-gray-800">
            {t("index.customer_reviews_title")}
          </h2>
          <p className="text-lg text-gray-500 font-medium">
            {t("index.customer_reviews_desc")}
          </p>
        </div>
      </div>
      <div>
        <TestimonialCarousel />
      </div>
    </div>
  );
}
