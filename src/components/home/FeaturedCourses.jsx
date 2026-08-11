"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import CourseCard from "@/components/cards/CourseCard";

export default function FeaturedCourses({}) {
  // Mock Data
  const featuredCourses = [
    {
      id: 1,
      title: "دوره ویژه بدنسازی",
      category: "Elite",
      phases: 7,
      image: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
      progress: 50,
    },
    {
      id: 2,
      title: "دوره ویژه بدنسازی",
      category: "Elite",
      phases: 7,
      image: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
      progress: 50,
    },
    {
      id: 3,
      title: "دوره ویژه بدنسازی",
      category: "Elite",
      phases: 7,
      image: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
      progress: 50,
    },
    {
      id: 4,
      title: "دوره ویژه بدنسازی",
      category: "Elite",
      phases: 7,
      image: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
      progress: 50,
    },
  ];

  return (
    <section id="courses" className="w-full py-16 bg-[#f4f4f4]">
      <div className="max-w-[1300px] mx-auto px-4 flex flex-col gap-10">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#1a1c20] mb-4 border-r-4 border-[#f0a500] pr-3 inline-block">
            دوره‌های ویژه
          </h2>
          <p className="text-[15px] opacity-80 max-w-[700px] mx-auto leading-7">
            با شرکت در دوره‌های ویژه Fastness، مسیر شخصی‌سازی‌شده تناسب اندام و
            تغذیه علمی را تجربه کنید. ثبت‌نام آسان و شروع دوره تنها با چند کلیک
            انجام می‌شود.
          </p>
        </div>

        {/* Courses Slider */}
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
          className="py-6 w-full"
        >
          {featuredCourses.map((course) => (
            <SwiperSlide key={course.id}>
              <CourseCard course={course} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
