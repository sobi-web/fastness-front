export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 px-6 md:px-16 text-center text-white">
      
      {/* Gradient Background */}
      <div className="absolute inset-0">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-linear-to-r from-[#1a1c20] to-[#1a1c20]/90"></div>
        {/* Animated Color Blobs */}
        <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-[#f0a500]/30 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-[#cf7500]/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-[#f0a500]/20 rounded-full blur-2xl translate-x-[-50%] translate-y-[-50%]"></div>
      </div>

      {/* Content */}
      <h1 className="text-4xl md:text-6xl font-bold mb-4 relative z-10">
        Fastness
      </h1>
      <p className="text-lg md:text-2xl mb-8 relative z-10">
        پلتفرم خدمات تخصصی تغذیه و مربی‌گری ورزشی با برنامه‌های شخصی‌سازی‌شده
      </p>
      <a
        href="#courses"
        className="relative z-10 inline-block bg-[#f0a500] hover:bg-[#cf7500] text-[#1a1c20] font-semibold py-3 px-6 rounded transition"
      >
        مشاهده دوره‌ها
      </a>
    </section>
  );
}
