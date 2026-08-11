import Image from "next/image";

export default function TeamAndGoals() {
  const teamMembers = [
    {
      id: 1,
      name: "سارا نادری",
      role: "متخصص تغذیه",
      image: "https://placehold.co/120x120/1a1c20/f0a500?text=Nutrition+Expert",
    },
    {
      id: 2,
      name: "امیر عسگری",
      role: "مربی بدنسازی",
      image: "https://placehold.co/120x120/1a1c20/f0a500?text=Nutrition+Expert",
    },
    {
      id: 3,
      name: "دکتر محمد رضایی",
      role: "مربی ارشد سلامت",
      image: "https://placehold.co/120x120/1a1c20/f0a500?text=Nutrition+Expert",
    },
  ];

  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-[1300px] mx-auto px-4 flex flex-col gap-16">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold border-r-4 border-[#f0a500] pr-3 inline-block mb-4">
            تیم ما و اهداف
          </h2>
          <p className="opacity-80 text-[15px] max-w-[700px] mx-auto leading-7">
            تیم Fastness متشکل از مربیان و متخصصان مجرب است. هدف ما ارائه مسیر
            شخصی‌سازی‌شده، علمی و پایدار برای سلامتی و تناسب اندام شماست.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col items-center bg-[#f4f4f4] rounded-2xl p-6 hover:shadow-lg transition"
            >
              <Image
                src={member.image}
                width={120}
                height={120}
                className="rounded-full object-cover mb-4"
                alt={member.name}
              />
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="text-sm opacity-70">{member.role}</p>
            </div>
          ))}
        </div>

        {/* Goals Section */}
        <div className="mt-12 flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <h3 className="text-2xl font-bold border-r-4 border-[#f0a500] pr-3 mb-4">
              اهداف ما
            </h3>
            <ul className="flex flex-col gap-3 text-[15px] opacity-85">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-[#cf7500] rounded-full mt-2"></span>
                ارائه برنامه‌های شخصی‌سازی‌شده تغذیه و تمرین
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-[#cf7500] rounded-full mt-2"></span>
                افزایش آگاهی و سبک زندگی سالم برای کاربران
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-[#cf7500] rounded-full mt-2"></span>
                پیگیری دقیق پیشرفت کاربران و بهبود مستمر برنامه‌ها
              </li>
            </ul>
          </div>

          <div className="md:w-1/2 flex justify-center items-center">
            <Image
              src="https://placehold.co/400x300/1a1c20/f0a500?text=Nutrition+Expert"
              width={400}
              height={300}
              className="rounded-2xl object-cover shadow-lg"
              alt="اهداف تیم"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
