"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import Image from "next/image";

const testimonialsData = [
  {
    id: 1,
    name: "سارة المدني",
    avatarSrc: "/imgs/avatar.png",
    review:
      "لقد خططت مؤخرًا لعطلة عائلية إلى هاواي مع تطبيق ضيوف، حيث استمعوا إلى تفضيلاتنا واعتنوا بكل التفاصيل الصغيرة. مما جعلها تجربة خالية من التوتر بالنسبة لنا.",
    rating: 5,
  },
  {
    id: 2,
    name: "جون سميث",
    avatarSrc: "/imgs/avatar.png",
    review:
      "خدمة رائعة! لقد وفروا لي أفضل صفقة طيران وفندق. سأستخدم هذا التطبيق بالتأكيد مرة أخرى لرحلتي القادمة إلى أوروبا.",
    rating: 4,
  },
  {
    id: 3,
    name: "أحمد العتيبي",
    avatarSrc: "/imgs/avatar.png",
    review:
      "أفضل منصة حجز رأيتها حتى الآن. كل شيء كان سهلاً، من الحجز إلى الدفع. أوصي بشدة!",
    rating: 5,
  },
  {
    id: 4,
    name: "إيميلي كارتر",
    avatarSrc: "/imgs/avatar.png",
    review:
      "تجربة سلسة وممتازة. فريق الدعم كان متعاوناً للغاية وأجاب على جميع استفساراتي بسرعة. شكراً لكم.",
    rating: 4,
  },
  {
    id: 5,
    name: "مارك وليامز",
    avatarSrc: "/imgs/avatar.png",
    review:
      "التخطيط لرحلة عمل لم يكن أسهل من هذا. واجهة المستخدم سهلة والخيارات وفيرة. أوصي به بشدة للمحترفين.",
    rating: 5,
  },
];

export function TestimonialCarousel() {
  const [activeTestimonial, setActiveTestimonial] = useState(
    testimonialsData[0]
  );

  const renderRating = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 sm:h-5 sm:w-5 ${
          index < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
        }`}
      />
    ));
  };

  // Filter out active testimonial from avatar list
  const filteredTestimonials = testimonialsData.filter(
    (t) => t.id !== activeTestimonial.id
  );

  // Split for desktop layout
  const middleIndex = Math.ceil(filteredTestimonials.length / 2);
  const leftAvatars = filteredTestimonials.slice(0, middleIndex);
  const rightAvatars = filteredTestimonials.slice(middleIndex);

  const AvatarButton = ({
    testimonial,
    size = "default",
  }: {
    testimonial: (typeof testimonialsData)[0];
    size?: "default" | "small";
  }) => (
    <button
      className={`rounded-full overflow-hidden border-4 cursor-pointer transition-all duration-300 shrink-0
        ${size === "small" ? "w-14 h-14 sm:w-16 sm:h-16" : "w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28"}
        ${
          testimonial.id === activeTestimonial.id
            ? "border-teal-400 scale-110 shadow-lg opacity-100"
            : "border-gray-200 scale-90 opacity-50 hover:opacity-100 hover:scale-95"
        }`}
      onClick={() => setActiveTestimonial(testimonial)}
    >
      <Image
        src={testimonial.avatarSrc}
        alt={testimonial.name}
        width={112}
        height={112}
        className="object-cover w-full h-full"
      />
    </button>
  );

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      {/* Mobile Layout: Avatars on top, card below */}
      <div className="lg:hidden flex flex-col items-center gap-6">
        {/* Mobile Avatars Row */}
        <div className="flex justify-center gap-2 sm:gap-3 flex-wrap max-w-sm sm:max-w-md">
          {testimonialsData.map((t) => (
            <AvatarButton key={t.id} testimonial={t} size="small" />
          ))}
        </div>

        {/* Mobile Testimonial Card */}
        <div className="w-full max-w-sm sm:max-w-md p-4 sm:p-6 pt-10 sm:pt-12 rounded-2xl bg-gray-800 shadow-xl text-white text-center relative mt-6">
          {/* Avatar on Card */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <Image
                src={activeTestimonial.avatarSrc}
                alt={activeTestimonial.name}
                width={80}
                height={80}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Rating */}
          <div className="flex justify-center mb-3">
            {renderRating(activeTestimonial.rating)}
          </div>

          {/* Review Text */}
          <div className="relative text-sm sm:text-base font-light leading-relaxed mb-6 px-2 sm:px-4">
            <span className="absolute -top-2 right-0 sm:right-2 text-2xl sm:text-3xl text-gray-500">
              &ldquo;
            </span>
            <p className="text-gray-200">{activeTestimonial.review}</p>
            <span className="absolute -bottom-2 left-0 sm:left-2 text-2xl sm:text-3xl text-gray-500">
              &rdquo;
            </span>
          </div>

          {/* Reviewer Name */}
          <div className="font-bold bg-white w-fit mx-auto absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-md shadow-md text-black py-1.5 px-3 text-xs sm:text-sm whitespace-nowrap">
            {activeTestimonial.name}
          </div>
        </div>
      </div>

      {/* Desktop Layout: Avatars on sides, card in center */}
      <div className="hidden lg:flex justify-center items-center gap-6 xl:gap-10">
        {/* Left Avatars */}
        <div className="flex  gap-4 xl:gap-6">
          {leftAvatars.map((t) => (
            <AvatarButton key={t.id} testimonial={t} />
          ))}
        </div>

        {/* Main Testimonial Card */}
        <div className="w-full max-w-lg xl:max-w-xl p-8 xl:p-10 pt-14 rounded-3xl bg-gray-800 shadow-2xl text-white text-center relative">
          {/* Avatar on Card */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-20 h-20 xl:w-24 xl:h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <Image
                src={activeTestimonial.avatarSrc}
                alt={activeTestimonial.name}
                width={96}
                height={96}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Rating */}
          <div className="flex justify-center mb-4 mt-2">
            {renderRating(activeTestimonial.rating)}
          </div>

          {/* Review Text */}
          <div className="relative text-lg xl:text-xl font-light leading-relaxed mb-8 px-6">
            <span className="absolute -top-2 right-4 text-4xl text-gray-500">
              &ldquo;
            </span>
            <p className="text-gray-200">{activeTestimonial.review}</p>
            <span className="absolute -bottom-2 left-4 text-4xl text-gray-500">
              &rdquo;
            </span>
          </div>

          {/* Reviewer Name */}
          <div className="font-bold bg-white w-fit mx-auto absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-md shadow-md text-black py-2 px-4 whitespace-nowrap">
            {activeTestimonial.name}
          </div>
        </div>

        {/* Right Avatars */}
        <div className="flex  gap-4 xl:gap-6">
          {rightAvatars.map((t) => (
            <AvatarButton key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TestimonialCarousel;
