"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignUpPage() {
  const [phone, setPhone] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    // ❌ اینجا باید API برای ارسال کد تایید باشه
    console.log({ phone });
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#1a1c20] to-[#111827] px-4">
      {/* Background decorative circles */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#f0a500]/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute top-1/4 right-[-96px] w-72 h-72 bg-[#cf7500]/20 rounded-full blur-2xl animate-spin-slow"></div>
      <div className="absolute bottom-[-80px] left-1/3 w-80 h-80 bg-[#f0a500]/10 rounded-full blur-3xl animate-ping-slow"></div>

      <div className="relative max-w-md w-full bg-[#1f2024]/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 z-10">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          ثبت‌نام / ورود
        </h1>
        <p className="text-center text-sm text-[#f0a500]/80 mb-6">
          با وارد کردن شماره تلفن خود، کد تایید برای شما ارسال خواهد شد
        </p>

        <form onSubmit={handleSignUp} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="mb-1 text-sm text-white/80 font-medium">
              شماره تماس
            </label>
            <input
              type="tel"
              placeholder="مثلاً 09121234567"
              className="border border-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f0a500] bg-[#2a2b30] text-white placeholder:text-white/50"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="mt-2 bg-[#f0a500] hover:bg-[#cf7500] text-white py-3 rounded-xl transition font-medium"
          >
            دریافت کد تایید
          </button>
        </form>

        <Link href="/" className="flex justify-center mt-4 text-white/80 text-sm hover:text-[#f0a500] transition">
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </main>
  );
}
