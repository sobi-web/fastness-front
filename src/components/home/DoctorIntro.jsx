import Image from "next/image";

export default function DoctorIntro() {
  return (
    <section className="w-full py-16 bg-[#f4f4f4]">
      <div className="max-w-[1300px] mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
        {/* Doctor Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <Image
            src="https://placehold.co/500x600/1a1c20/f0a500?text=Nutrition+Expert"
            width={500}
            height={600}
            alt="دکتر تغذیه"
            className="rounded-3xl shadow-xl object-cover"
          />
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 flex flex-col gap-6 text-[#1a1c20]">
          <h2 className="text-3xl font-bold leading-[1.4] border-r-4 border-[#f0a500] pr-3">
            معرفی پزشک و متخصص تغذیه
          </h2>

          <p className="text-[15px] opacity-80 leading-7">
            در Fastness تمام برنامه‌های تغذیه، مکمل‌ها و آموزش‌های تمرینی توسط
            متخصصین مجرب و بر اساس وضعیت سلامت هر فرد طراحی می‌شوند. ما باور
            داریم که هر بدن منحصر به‌فرد است، به همین دلیل مسیر سلامتی و تناسب
            اندام شما باید دقیق، شخصی‌سازی شده و اصولی باشد.
          </p>

          <ul className="text-[15px] leading-8 flex flex-col gap-2">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#cf7500] rounded-full"></span>
              طراحی برنامه غذایی متناسب با شرایط بدنی و سبک زندگی
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#cf7500] rounded-full"></span>
              بررسی دقیق وضعیت سلامت و سابقه پزشکی کاربران
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#cf7500] rounded-full"></span>
              نظارت مستمر بر پیشرفت و وضعیت جسمانی در طول دوره
            </li>
          </ul>

          <div>
            <a
              href="/coaches"
              className="inline-block mt-4 px-8 py-3 bg-[#f0a500] hover:bg-[#cf7500] text-white rounded-xl transition font-medium"
            >
              مشاهده مربیان و متخصصان
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
