"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [coachesOpen, setCoachesOpen] = useState(false);

  return (
    <header className="bg-[#f4f4f4] shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* لوگو */}
        <Link href="/" className="text-2xl font-bold text-[#1a1c20]">
          Fastness
        </Link>

        {/* منوی دسکتاپ */}
        <nav className="hidden md:flex md:items-center md:space-x-4">
          <Link href="/" className="px-3 py-2 text-[#1a1c20] hover:text-[#f0a500] transition">
            صفحه اصلی
          </Link>

          {/* Courses */}
          <div className="relative group">
            <button className="flex items-center gap-1 px-3 py-2 text-[#1a1c20] hover:text-[#f0a500] transition">
              دوره‌ها <ChevronDownIcon className="w-4 h-4 ml-1" />
            </button>
            <ul className="absolute right-0 w-[200px] overflow-hidden top-full mt-1 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <li>
                <Link
                  href="/courses/elite"
                  className="block px-4 py-2 text-[#1a1c20] hover:bg-[#f0a500] hover:text-white transition"
                >
                  ویژه
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/standard"
                  className="block px-4 py-2 text-[#1a1c20] hover:bg-[#f0a500] hover:text-white transition"
                >
                  استاندارد
                </Link>
              </li>
            </ul>
          </div>

          {/* Coaches */}
          <div className="relative group">
            <button className="flex items-center gap-1 px-3 py-2 text-[#1a1c20] hover:text-[#f0a500] transition">
              نمایندگان <ChevronDownIcon className="w-4 h-4 ml-1" />
            </button>
            <ul className="absolute right-0 w-[200px] overflow-hidden top-full mt-1 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <li>
                <Link
                  href="/agents"
                  className="block px-4 py-2 text-[#1a1c20] hover:bg-[#f0a500] hover:text-white transition"
                >
                  لیست نمایندگان
                </Link>
              </li>
              <li>
                <Link
                  href="/agents/register"
                  className="block px-4 py-2 text-[#1a1c20] hover:bg-[#f0a500] hover:text-white transition"
                >
                  ثبت نماینده جدید
                </Link>
              </li>
            </ul>
          </div>

          <Link href="/about" className="px-3 py-2 text-[#1a1c20] hover:text-[#f0a500] transition">
            درباره
          </Link>

          <Link
            href="/profile"
            className="px-4 py-2 bg-[#f0a500] hover:bg-[#cf7500] text-white rounded transition"
          >
            پروفایل / ورود
          </Link>
        </nav>

        {/* منوی موبایل */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(true)}>
            <Bars3Icon className="w-6 h-6 text-[#1a1c20]" />
          </button>
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-30 z-40 transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Drawer موبایل */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#f4f4f4] shadow-lg z-50 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => setMenuOpen(false)}>
            <XMarkIcon className="w-6 h-6 text-[#1a1c20]" />
          </button>
        </div>
        <ul className="flex flex-col mt-4 space-y-2 px-4">
          <li>
            <Link href="/" className="block py-2 text-[#1a1c20] hover:text-[#f0a500] transition">
              صفحه اصلی
            </Link>
          </li>

          {/* Courses Accordion */}
          <li>
            <button
              onClick={() => setCoursesOpen(!coursesOpen)}
              className="w-full flex justify-between items-center gap-1 py-2 text-[#1a1c20] hover:text-[#f0a500] transition"
            >
              دوره‌ها <ChevronDownIcon className={`w-5 h-5 ml-2 transition-transform ${coursesOpen ? "rotate-180" : ""}`} />
            </button>
            {coursesOpen && (
              <ul className="pl-4 mt-2 space-y-1">
                <li>
                  <Link href="/courses/elite" className="block text-[#1a1c20] hover:text-[#f0a500] transition">
                    ویژه
                  </Link>
                </li>
                <li>
                  <Link href="/courses/standard" className="block text-[#1a1c20] hover:text-[#f0a500] transition">
                    استاندارد
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Coaches Accordion */}
          <li>
            <button
              onClick={() => setCoachesOpen(!coachesOpen)}
              className="w-full flex justify-between items-center gap-1 py-2 text-[#1a1c20] hover:text-[#f0a500] transition"
            >
              مربیان <ChevronDownIcon className={`w-5 h-5 ml-2 transition-transform ${coachesOpen ? "rotate-180" : ""}`} />
            </button>
            {coachesOpen && (
              <ul className="pl-4 mt-2 space-y-1">
                <li>
                  <Link href="/coaches" className="block text-[#1a1c20] hover:text-[#f0a500] transition">
                    لیست مربیان
                  </Link>
                </li>
                <li>
                  <Link href="/coaches/register" className="block text-[#1a1c20] hover:text-[#f0a500] transition">
                    ثبت مربی جدید
                  </Link>
                </li>
              </ul>
            )}
          </li>

          <li>
            <Link href="/about" className="block py-2 text-[#1a1c20] hover:text-[#f0a500] transition">
              درباره
            </Link>
          </li>

          <li>
            <Link
              href="/profile"
              className="block py-2 bg-[#f0a500] hover:bg-[#cf7500] text-white rounded transition text-center"
            >
              پروفایل / ورود
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
