"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { UserCircleIcon } from "@heroicons/react/24/solid";

export default function TestimonialsSlider() {
  // Mock Data
  const testimonials = [
    {
      id: 1,
      name: "علی حسینی",
      role: "کاربر Elite",
      comment:
        "دوره‌ها خیلی کاربردی هستند. برنامه غذایی و تمرینات شخصی‌سازی شده دقیقاً با شرایط من مطابقت داشت.",
    },
    {
      id: 2,
      name: "سارا نادری",
      role: "کاربر Standard",
      comment:
        "مربی‌ها بسیار حرفه‌ای هستند و پیگیری پیشرفت من باعث شد انگیزه‌ام بیشتر شود. پلتفرم بسیار کاربرپسند است.",
    },
    {
      id: 3,
      name: "امیر عسگری",
      role: "کاربر Elite",
      comment:
        "کیفیت ویدیوها عالیه و توضیحات صوتی خیلی کمک‌کننده هستند. تجربه خیلی خوبی بود و توصیه می‌کنم.",
    },
    {
      id: 4,
      name: "امیر عسگری",
      role: "کاربر Elite",
      comment:
        "کیفیت ویدیوها عالیه و توضیحات صوتی خیلی کمک‌کننده هستند. تجربه خیلی خوبی بود و توصیه می‌کنم.",
    },
  ];

  return (
    <section className="w-full py-16 bg-[#f4f4f4]">
      <div className="max-w-[1300px] mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 border-r-4 border-[#f0a500] pr-3">
          نظرات کاربران
        </h2>

        <Swiper
          modules={[Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="bg-white rounded-2xl p-6 h-full flex flex-col justify-between shadow-lg hover:shadow-xl transition">
                <p className="text-[15px] opacity-90 mb-4">{t.comment}</p>
                <div className="mt-auto flex items-center gap-3">
                  {/* آیکون کاربر داخل دایره */}
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#f0a500] text-white">
                    <UserCircleIcon className="w-6 h-6" />
                  </div>

                  {/* اسم و نقش */}
                  <div>
                    <h3 className="font-semibold text-[#1a1c20]">{t.name}</h3>
                    <span className="text-sm opacity-70">{t.role}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
