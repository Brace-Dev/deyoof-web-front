"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import Image from "next/image";

// Assuming testimonialsData and Testimonial interface are defined above or imported
// (using the data defined in the previous step)

const testimonialsData = [
  {
    id: 1,
    name: "سارة المدني",
    avatarSrc: "/imgs/avatar.png",
    review:
      "لقد خططت مؤخرًا لعطلة عائلية إلى هاواي مع تطبيق ضيوف، حيث استمعوا إلى تفضيلاتنا واعتنوا بكل التفاصيل الصغيرة. مما جعلها تجربة خالية من التوتر بالنسبة لنا.",
    rating: 5,
    mainAvatarSrc:
      "https://via.placeholder.com/100/343A40/FFFFFF?text=ARABSTOO",
  },
  {
    id: 2,
    name: "جون سميث",
    avatarSrc: "/imgs/avatar.png",
    review:
      "خدمة رائعة! لقد وفروا لي أفضل صفقة طيران وفندق. سأستخدم هذا التطبيق بالتأكيد مرة أخرى لرحلتي القادمة إلى أوروبا.",
    rating: 4,
    mainAvatarSrc:
      "https://via.placeholder.com/100/343A40/FFFFFF?text=ARABSTOO",
  },
  {
    id: 3,
    name: "أحمد العتيبي",
    avatarSrc: "/imgs/avatar.png",
    review:
      "أفضل منصة حجز رأيتها حتى الآن. كل شيء كان سهلاً، من الحجز إلى الدفع. أوصي بشدة!",
    rating: 5,
    mainAvatarSrc:
      "https://via.placeholder.com/100/343A40/FFFFFF?text=ARABSTOO",
  },
  {
    id: 4,
    name: "إيميلي كارتر",
    avatarSrc: "/imgs/avatar.png",
    review:
      "تجربة سلسة وممتازة. فريق الدعم كان متعاوناً للغاية وأجاب على جميع استفساراتي بسرعة. شكراً لكم.",
    rating: 4,
    mainAvatarSrc:
      "https://via.placeholder.com/100/343A40/FFFFFF?text=ARABSTOO",
  },
  {
    id: 5,
    name: "مارك وليامز",
    avatarSrc: "/imgs/avatar.png",
    review:
      "التخطيط لرحلة عمل لم يكن أسهل من هذا. واجهة المستخدم سهلة والخيارات وفيرة. أوصي به بشدة للمحترفين.",
    rating: 5,
    mainAvatarSrc:
      "https://via.placeholder.com/100/343A40/FFFFFF?text=ARABSTOO",
  },
];

export function TestimonialCarousel() {
  // Set the initial active testimonial to the first one in the array
  const [activeTestimonial, setActiveTestimonial] = useState(
    testimonialsData[0]
  );

  // Function to render the star rating
  const renderRating = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
        }`}
      />
    ));
  };

  return (
    <>
      <div className="flex flex-col items-center space-y-8 overflow- relative w-full">
        {/* Calculate split points for balanced rows */}
        {(() => {
          // Remove the active testimonial from the avatar rows
          const filtered = testimonialsData.filter(
            (t) => t.id !== activeTestimonial.id
          );

          // Recalculate split rows without the active avatar
          const middleIndex = Math.ceil(filtered.length / 2);
          const topRow = filtered.slice(0, middleIndex);
          const bottomRow = filtered.slice(middleIndex);

          return (
            <div className="flex justify-center gap-6 items-center">
              {/* left row of avatars */}
              <div className="flex justify-center space-x-2 space-x-reverse overflow- w-full gap-6">
                {topRow.map((t) => (
                  <div
                    key={t.id}
                    className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow- border-4 cursor-pointer transition-all duration-300 ${
                      t.id === activeTestimonial.id
                        ? "border-teal-400 scale-110 shadow-lg"
                        : "border-gray-200 scale-90 opacity-50 hover:opacity-100"
                    }`}
                    onClick={() => setActiveTestimonial(t)}
                  >
                    <Image
                      src={t.avatarSrc}
                      alt={t.name}
                      width={100}
                      height={100}
                      className="object-cover w-full h-full"
                    />
                  </div>
                ))}
              </div>

              {/* Main Testimonial Card */}
              <div className="mt-8  sm:mt-12 w-full max-w-xl p-6 sm:p-10 rounded-3xl bg-gray-800 shadow-2xl text-white text-center relative">
                <div
                  className="absolute top-0 -left-2 w-full h- bg-gray-800 rounded-3xl 
              -translate-y-1 origin-top 
              skew-y-[8deg]"
                ></div>

                {/* Main Avatar and Rating */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-20 h-20 rounded-full overflow- border-4 border-white">
                    <Image
                      src={activeTestimonial.avatarSrc}
                      alt="Logo"
                      width={100}
                      height={100}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
                <div className="flex justify-center mt-6 mb-4">
                  {renderRating(activeTestimonial.rating)}
                </div>

                {/* Review Text */}
                <div className="relative text-lg sm:text-xl font-light leading-relaxed mb-6">
                  <span className="absolute top-0 right-0 text-4xl transform -translate-y-4">
                    “
                  </span>
                  <p className="text-gray-200">{activeTestimonial.review}</p>
                  <span className="absolute bottom-0 left-0 text-4xl transform translate-y-4">
                    ”
                  </span>
                </div>

                {/* Reviewer Name */}
                <div className="font-bold bg-white w-fit mx-auto absolute -bottom-4 -50 start-[50%] translate-x-[50%] rounded-md shadow-md text-black py-2 px-4">
                  {activeTestimonial.name}
                </div>
              </div>

              {/* right row of avatars */}
              <div className="flex justify-center space-x-2 space-x-reverse overflow- w-full gap-6">
                {bottomRow.map((t) => (
                  <div
                    key={t.id}
                    className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow- border-4 cursor-pointer transition-all duration-300 border-gray-200 scale-90 opacity-50 hover:opacity-100`}
                    onClick={() => setActiveTestimonial(t)}
                  >
                    <Image
                      src={t.avatarSrc}
                      alt={t.name}
                      width={100}
                      height={100}
                      className="object-cover w-full h-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </>
  );
}

export default TestimonialCarousel;
