import Image from "next/image";
import {
  PlayIcon,
  DocumentTextIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";

export default function CourseDetail({ id }) {
  // Mock Data
  const course = {
    id,
    title: "پروتکل‌های افزایش حجم عضلانی",
    description:
      "این دوره شامل پروتکل‌های تخصصی تغذیه و تمرین برای افزایش حجم عضلانی به صورت پایدار و علمی می‌باشد.",
    image: "https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert",
    price: "590,000",
    lessons: [
      {
        id: 1,
        title: "فاز اول: آماده‌سازی متابولیک",
        type: "video",
        locked: false,
      },
      {
        id: 2,
        title: "توضیح مکمل‌های مورد نیاز",
        type: "document",
        locked: false,
      },
      {
        id: 3,
        title: "فاز دوم: تمرینات قدرتی سنگین",
        type: "video",
        locked: true,
      },
      { id: 4, title: "برنامه غذایی روزانه", type: "document", locked: true },
    ],
  };

  return (
    <main className="w-full max-w-[1300px] mx-auto px-4 py-10 text-[#1a1c20] pt-[120px]">
      {/* Banner */}
      <div className="rounded-2xl overflow-hidden mb-8 border border-[#e5e5e5]">
        <Image
          src={course.image}
          width={1200}
          height={400}
          className="w-full h-[250px] sm:h-[350px] object-cover"
          alt={course.title}
          unoptimized
        />
      </div>

      {/* Header */}
      <div className="flex flex-col gap-3 mb-10">
        <h1 className="text-3xl font-bold">{course.title}</h1>

        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-[#cf7500]">
            {course.price} تومان
          </span>

          <button className="bg-[#f0a500] hover:bg-[#cf7500] transition text-white px-6 py-3 rounded-xl">
            شروع دوره
          </button>
        </div>
      </div>

      {/* Video Player MOCK */}
      <div className="w-full bg-black rounded-2xl aspect-video flex items-center justify-center text-white mb-12">
        <span className="opacity-60 text-lg">
          ویدیو این جلسه پس از خرید قابل مشاهده است
        </span>
      </div>

      {/* Lessons Section */}
      <section className="mb-14">
        <h2 className="text-xl font-semibold mb-5 border-r-4 border-[#f0a500] pr-3">
          جلسات دوره
        </h2>

        <ul className="flex flex-col gap-4">
          {course.lessons.map((lesson) => (
            <li
              key={lesson.id}
              className="flex items-center justify-between p-4 border border-[#e5e5e5] rounded-xl bg-white hover:shadow-lg transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {lesson.type === "video" && (
                  <VideoCameraIcon className="w-6 h-6 text-[#cf7500]" />
                )}
                {lesson.type === "document" && (
                  <DocumentTextIcon className="w-6 h-6 text-[#cf7500]" />
                )}
                <span>{lesson.title}</span>
              </div>

              {lesson.locked ? (
                <span className="text-sm opacity-50">🔒 قفل</span>
              ) : (
                <button className="flex items-center gap-1 text-[#f0a500] hover:text-[#cf7500] transition">
                  <PlayIcon className="w-5 h-5" /> اجرا
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Description */}
      <section className="mb-20 leading-8">
        <h2 className="text-xl font-semibold mb-4 border-r-4 border-[#f0a500] pr-3">
          توضیحات دوره
        </h2>
        <p className="text-[15px] opacity-90">{course.description}</p>
      </section>
    </main>
  );
}
