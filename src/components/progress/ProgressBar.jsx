"use client";

export function ProgressBar({ progress }) {
  return (
    <div className="w-full h-3 bg-[#f4f4f4] rounded-full mt-2">
      <div
        className="h-3 bg-[#f0a500] rounded-full transition-all"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
}
