export default function Panel() {
  return (
    <>
      {/* Content */}
      <main className="flex-1 p-6 mt-16 lg:mt-0">
        {/* Title */}
        <h1 className="text-2xl font-bold text-[#1a1c20] mb-8">داشبورد</h1>

        {/* Stats Row */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4 mb-8">
          {/* وزن */}
          <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
            <div className="text-4xl font-bold text-[#f0a500]">-3.2</div>
            <div className="text-sm opacity-80">کیلو کاهش وزن</div>
          </div>

          {/* کالری روزانه */}
          <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
            <div className="text-4xl font-bold text-[#f0a500]">1870</div>
            <div className="text-sm opacity-80">میانگین کالری مصرفی</div>
          </div>

          {/* تمرین‌ها */}
          <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
            <div className="text-4xl font-bold text-[#f0a500]">14</div>
            <div className="text-sm opacity-80">جلسه تمرین انجام شد</div>
          </div>

          {/* وضعیت بسته فعال */}
          <div className="bg-white rounded-xl shadow p-5">
            <p className="text-sm opacity-70">بسته فعلی</p>
            <p className="font-semibold mt-1">برنامه شخصی 30 روزه</p>
          </div>
        </div>

        {/* Progress Section */}
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-bold mb-4">پیشرفت دوره</h2>

            <div className="flex items-center gap-6">
              {/* Progress Circle */}
              <div className="relative w-28 h-28">
                <svg className="w-full h-full">
                  <circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="#eee"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="#f0a500"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={2 * Math.PI * 50}
                    strokeDashoffset={
                      2 * Math.PI * 50 - (65 / 100) * (2 * Math.PI * 50)
                    }
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-bold text-lg">
                  65%
                </span>
              </div>

              <div className="text-sm opacity-80 leading-relaxed">
                شما 65٪ از برنامه فعلی خود را تکمیل کرده‌اید.
                <br />
                آفرین! همین روند را ادامه بده 💪🔥
              </div>
            </div>
          </div>

          {/* Course Result Card */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-bold mb-4">آخرین فعالیت‌ها</h2>
            <ul className="text-sm opacity-80 space-y-2">
              <li>✅ روز 14 تمرین بالا تنه ✔️</li>
              <li>🍎 مصرف 1800 کالری امروز ثبت شد</li>
              <li>📝 مربی شما یادداشت جدید اضافه کرد</li>
            </ul>
          </div>
        </div>

        {/* Purchased Courses */}
        <h2 className="font-bold text-lg mb-4">دوره‌های خریداری‌شده</h2>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {["چربی‌سوزی پیشرفته", "عضله‌سازی اصولی", "تغذیه پاکسازی"].map(
            (course, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow p-5 hover:shadow-md transition"
              >
                <h3 className="font-semibold text-[#1a1c20] mb-2">{course}</h3>
                <p className="text-sm opacity-75 mb-4">دسترسی دائم</p>
                <a
                  href="#"
                  className="text-[#f0a500] font-semibold hover:text-[#cf7500] transition"
                >
                  مشاهده دوره →
                </a>
              </div>
            )
          )}
        </div>
      </main>
    </>
  );
}
