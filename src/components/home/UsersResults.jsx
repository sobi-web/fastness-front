"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

export default function UsersResults({ users = [] }) {
  // برای تست می‌تونی مقدار اولیه بده
  const usersData =
    users.length > 0
      ? users
      : [
          {
            id: 1,
            name: "علی حسینی",
            avatar: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
            result: "کاهش وزن ۵ کیلو در ۳۰ روز",
            status: "Elite",
          },
          {
            id: 2,
            name: "سارا نادری",
            avatar: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
            result: "افزایش عضله و قدرت بدنی",
            status: "Standard",
          },
          {
            id: 3,
            name: "امیر عسگری",
            avatar: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
            result: "بهبود سلامت و انرژی روزانه",
            status: "Elite",
          },
          {
            id: 4,
            name: "امیر عسگری",
            avatar: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
            result: "بهبود سلامت و انرژی روزانه",
            status: "Elite",
          },
        ];

  return (
    <section className="py-16 px-6 md:px-16 bg-white">
      <div className="max-w-[1300px] mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 border-r-4 border-[#f0a500] pr-3">
          نمونه نتایج کاربران
        </h2>

        <Swiper
          modules={[Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pt-6"
        >
          {usersData.map((user) => (
            <SwiperSlide key={user.id}>
              <div className="bg-[#f4f4f4] p-6 rounded-2xl shadow hover:shadow-xl transition flex flex-col items-center gap-4">
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={120}
                  height={120}
                  className="w-24 h-24 rounded-full object-cover"
                />
                <h3 className="text-center font-semibold text-[#1a1c20]">
                  {user.name}
                </h3>
                <span
                  className={`text-sm px-3 py-1 rounded-full text-white ${
                    user.status === "Elite" ? "bg-[#f0a500]" : "bg-[#cf7500]"
                  }`}
                >
                  {user.status}
                </span>
                <p className="mt-2 text-center text-[#1a1c20] text-sm">
                  {user.result}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
