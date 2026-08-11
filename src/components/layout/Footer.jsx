"use client";

import { FaInstagram, FaTwitter, FaFacebook, FaTelegram } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="bg-[#1a1c20] text-white pt-16 pb-4 px-6 md:px-16">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* درباره Fastness */}
        <div>
          <h4 className="font-bold text-xl mb-4">Fastness</h4>
          <p className="text-sm opacity-80">
            پلتفرم تخصصی تغذیه و مربی‌گری ورزشی با برنامه‌های شخصی‌سازی‌شده
          </p>
        </div>

        {/* لینک‌ها */}
        <div>
          <h4 className="font-bold text-lg mb-4">لینک‌ها</h4>
          <ul className="text-sm space-y-2">
            <li>
              <a href="#courses" className="hover:text-[#f0a500] transition">
                دوره‌ها
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#f0a500] transition">
                درباره ما
              </a>
            </li>
            <li>
              <a href="#coaches" className="hover:text-[#f0a500] transition">
                مربیان
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#f0a500] transition">
                تماس با ما
              </a>
            </li>
          </ul>
        </div>

        {/* تماس */}
        <div>
          <h4 className="font-bold text-lg mb-4">تماس</h4>
          <div className="flex items-center gap-2 mb-2">
            <HiOutlineMail className="w-5 h-5 text-[#f0a500]" />
            <a
              href="mailto:info@fastness.com"
              className="text-sm opacity-80 hover:text-[#f0a500] transition"
            >
              info@fastness.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <HiOutlinePhone className="w-5 h-5 text-[#f0a500]" />
            <a
              href="tel:+989120000000" dir="ltr"
              className="text-sm opacity-80 hover:text-[#f0a500] transition"
            >
              +98 912 000 0000
            </a>
          </div>
        </div>

        {/* شبکه‌های اجتماعی */}
        <div>
          <h4 className="font-bold text-lg mb-4">ما را دنبال کنید</h4>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#f0a500]/20 hover:bg-[#f0a500] transition"
            >
              <FaInstagram className="w-5 h-5 text-white hover:text-[#1a1c20]" />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#f0a500]/20 hover:bg-[#f0a500] transition"
            >
              <FaTelegram className="w-5 h-5 text-white hover:text-[#1a1c20]" />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#f0a500]/20 hover:bg-[#f0a500] transition"
            >
              <FaTwitter className="w-5 h-5 text-white hover:text-[#1a1c20]" />
            </a>
          </div>
        </div>
      </div>

      {/* کپی‌رایت */}
      <p className="mt-30 text-center text-sm text-[#f0a500]">
        &copy; 2025 Fastness. تمام حقوق محفوظ است.
      </p>
    </footer>
  );
}
