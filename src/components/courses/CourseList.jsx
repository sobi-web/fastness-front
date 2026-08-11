import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { FaCaretDown } from "react-icons/fa";
import { useState } from "react";

export default function CourseList() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Mock Data
  const coursesMock = [
    {
      id: 1,
      title: "برنامه‌ریزی تمرینی برای چربی‌سوزی",
      category: "تمرینات",
      level: "متوسط",
      image: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
      price: "420,000",
    },
    {
      id: 2,
      title: "تغذیه سالم و پایدار برای کاهش وزن",
      category: "تغذیه",
      level: "مقدماتی",
      image: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
      price: "350,000",
    },
    {
      id: 3,
      title: "پروتکل‌های افزایش حجم عضلانی",
      category: "تمرینات",
      level: "حرفه‌ای",
      image: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
      price: "590,000",
    },
  ];

  const specialties = ["همه", "بدنسازی", "کاهش وزن", "تغذیه ورزشی", "فیتنس"];

  const filteredCourses = coursesMock.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="w-full max-w-[1300px] mx-auto px-4 py-16 text-[#1a1c20] pt-[120px]">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-8 border-r-4 border-[#f0a500] pr-3">
        دوره‌های آموزشی
      </h1>

      {/* Filters */}
      <div className="bg-[#f4f4f4] p-5 rounded-2xl border border-[#e5e5e5] flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-[350px]">
          <input
            type="text"
            placeholder="جستجوی دوره..."
            className="w-full rounded-xl border border-[#ddd] py-3 pr-10 pl-4 focus:ring-1 focus:ring-black outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <MagnifyingGlassIcon className="w-6 h-6 absolute right-3 top-1/2 -translate-y-1/2 text-[#1a1c20]/60" />
        </div>

        {/* Filters (Test UI - Not functional yet) */}
        <div className="relative">
          <FaCaretDown className="absolute w-8 h-5 left-0.5 top-1/2 translate-y-[-50%] bg-white" />
          <select
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white text-sm outline-none focus-within:border-black"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {specialties.map((type, idx) => (
              <option key={idx} value={type === "همه" ? "all" : type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Courses List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="bg-white border border-[#e5e5e5] hover:shadow-lg transition rounded-2xl overflow-hidden"
          >
            <Image
              src={course.image}
              width={500}
              height={300}
              className="w-full h-[200px] object-cover"
              alt={course.title}
              unoptimized
            />

            <div className="p-4 flex flex-col gap-3">
              <h3 className="font-semibold text-lg line-clamp-2">
                {course.title}
              </h3>

              <div className="flex items-center justify-between mt-2">
                <span className="text-[#cf7500] font-bold">
                  {course.price} تومان
                </span>

                <a
                  href={`/courses/${course.id}`}
                  className="bg-[#f0a500] hover:bg-[#cf7500] transition px-4 py-2 text-white rounded-xl text-sm"
                >
                  مشاهده دوره
                </a>
              </div>
            </div>
          </div>
        ))}

        {filteredCourses.length === 0 && (
          <p className="text-center text-gray-500 col-span-full mt-8">
            دوره ای یافت نشد
          </p>
        )}
      </div>

      {/* Pagination (Static Placeholder For Now) */}
      <div className="mt-12 flex justify-center gap-2 text-sm">
        <button className="px-4 py-2 rounded-lg border border-[#e5e5e5] hover:bg-[#f4f4f4]">
          قبلی
        </button>
        <button className="px-4 py-2 rounded-lg bg-[#f0a500] text-white">
          1
        </button>
        <button className="px-4 py-2 rounded-lg border border-[#e5e5e5] hover:bg-[#f4f4f4]">
          2
        </button>
        <button className="px-4 py-2 rounded-lg border border-[#e5e5e5] hover:bg-[#f4f4f4]">
          بعدی
        </button>
      </div>
    </main>
  );
}
