"use client";

import { useState, useRef } from "react";
import Link from "next/link";

export default function VerifyCodePage() {
  const [code, setCode] = useState(["", "", "", "", ""]);
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return; // فقط عدد
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // حرکت به باکس بعدی
    if (value && index < 4) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleBackspace = (e, index) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    console.log("Verify code:", code.join(""));
    // ❌ اینجا باید API تایید کد باشه
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#1a1c20] to-[#111827] px-4">
      {/* Background decorative circles */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#f0a500]/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute top-1/4 right-[-96px] w-72 h-72 bg-[#cf7500]/20 rounded-full blur-2xl animate-spin-slow"></div>
      <div className="absolute bottom-[-80px] left-1/3 w-80 h-80 bg-[#f0a500]/10 rounded-full blur-3xl animate-ping-slow"></div>

      <div className="relative max-w-md w-full bg-[#1f2024]/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 z-10">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          تایید شماره تماس
        </h1>
        <p className="text-center text-sm text-[#f0a500]/80 mb-6">
          لطفاً کد ۵ رقمی ارسال شده به شماره خود را وارد کنید
        </p>

        <form onSubmit={handleVerify} className="flex flex-col gap-6">
          <div className="flex justify-between gap-2" dir="ltr">
            {code.map((num, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={1}
                value={num}
                ref={(el) => (inputsRef.current[idx] = el)}
                onChange={(e) => handleChange(e.target.value, idx)}
                onKeyDown={(e) => handleBackspace(e, idx)}
                className="w-12 h-14 text-center text-xl font-bold rounded-xl bg-[#2a2b30] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#f0a500]"
              />
            ))}
          </div>

          <button
            type="submit"
            className="mt-2 bg-[#f0a500] hover:bg-[#cf7500] text-white py-3 rounded-xl transition font-medium"
          >
            تایید و ورود
          </button>
        </form>

        <div className="flex items-center justify-between mt-6 text-white/80 text-sm">
          <button className="hover:text-[#f0a500] transition cursor-pointer">
            ارسال مجدد کد
          </button>
          <Link
            href="/auth/signup"
            className="hover:text-[#f0a500] transition"
          >
            تغییر شماره
          </Link>
        </div>
      </div>
    </main>
  );
}
