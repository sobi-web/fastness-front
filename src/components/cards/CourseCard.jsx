"use client";

import Image from "next/image";
import { ProgressBar } from "../progress/ProgressBar";

export default function CourseCard({ course }) {
  return (
    <div className="bg-white rounded shadow p-4 hover:shadow-lg transition">
      <Image
        src={course.image}
        alt={course.title}
        width={120}
        height={120}
        className="w-full h-40 object-cover rounded mb-4"
      />
      <h3 className="font-semibold text-[#1a1c20] text-lg">{course.title}</h3>
      <p className="text-sm text-[#1a1c20] mt-2">{course.category}</p>
      <ProgressBar progress={course.progress} />
      <button className="mt-4 w-full bg-[#f0a500] hover:bg-[#cf7500] text-[#1a1c20] font-semibold py-2 rounded transition">
        مشاهده دوره
      </button>
    </div>
  );
}
