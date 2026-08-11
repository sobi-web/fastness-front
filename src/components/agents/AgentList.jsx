import Image from "next/image";
import Link from "next/link";
import {
  MapPinIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import { FaCaretDown } from "react-icons/fa";

// Mock Data
const allAgents = [
  {
    id: 1,
    name: "رضا حسینی",
    city: "تهران",
    phone: "+98 912 000 0001",
    verified: true,
    image: "https://placehold.co/200x200/1a1c20/f0a500?text=Agent+1",
    mapLink: "https://goo.gl/maps/example1",
  },
  {
    id: 2,
    name: "مریم احمدی",
    city: "مشهد",
    phone: "+98 912 000 0002",
    verified: false,
    image: "https://placehold.co/200x200/1a1c20/f0a500?text=Agent+2",
    mapLink: "https://goo.gl/maps/example2",
  },
  {
    id: 3,
    name: "سعید محمدی",
    city: "اصفهان",
    phone: "+98 912 000 0003",
    verified: true,
    image: "https://placehold.co/200x200/1a1c20/f0a500?text=Agent+3",
    mapLink: "https://goo.gl/maps/example3",
  },
];

export default function AgentList() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const cities = ["همه", ...Array.from(new Set(allAgents.map((a) => a.city)))];

  const filteredAgents = allAgents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" || filter === "" || agent.city === filter)
  );

  return (
    <main className="max-w-[1300px] mx-auto px-4 py-16 text-[#1a1c20] pt-[72px]">
      <h1 className="text-3xl font-bold mt-12 mb-8 border-r-4 border-[#f0a500] pr-3">
        نمایندگان Fastness
      </h1>

      {/* Filters */}
      <div className="bg-[#f4f4f4] p-5 rounded-2xl border border-[#e5e5e5] flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-[350px]">
          <input
            type="text"
            placeholder="جستجوی دوره..."
            className="w-full rounded-xl border border-[#ddd] py-3 pr-10 pl-4 focus:ring-1 focus:ring-black outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <MagnifyingGlassIcon className="w-6 h-6 absolute right-3 top-1/2 -translate-y-1/2 text-[#1a1c20]/60" />
        </div>

        {/* Filters (Test UI - Not functional yet) */}
        <div className="relative">
          <FaCaretDown className="absolute w-8 h-5 left-0.5 top-1/2 translate-y-[-50%] bg-white" />
          <select
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white text-sm outline-none focus-within:border-black"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {cities.map((type, idx) => (
              <option key={idx} value={type === "همه" ? "all" : type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
        {filteredAgents.map((agent) => (
          <div
            key={agent.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            {/* Image */}
            <div className="relative w-full h-48">
              <Image
                src={agent.image}
                alt={agent.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col gap-2">
              {/* City & Map */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <span className="bg-[#f0a500] text-white px-2 py-1 rounded-lg text-sm font-semibold">
                    {agent.city}
                  </span>
                </div>
                <a
                  href={agent.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[#f0a500] hover:text-[#cf7500] transition text-sm"
                >
                  <MapPinIcon className="w-4 h-4" /> موقعیت
                </a>
              </div>

              <h2 className="text-xl font-semibold">
                {agent.name}{" "}
                {agent.verified && (
                  <span className="inline-block ms-1 text-[10px] text-green-500">
                    <CheckCircleIcon className="inline-block w-4 h-4 text-green-500" />{" "}
                    <span>تایید شده</span>
                  </span>
                )}
              </h2>

              <p className="text-sm opacity-80">
                تلفن:{" "}
                <a
                  href="tel:09121231212"
                  dir="ltr"
                  className="hover:text-black"
                >
                  {agent.phone}
                </a>
              </p>

              <Link
                href={`/agents/${agent.id}`}
                className="mt-2 inline-block text-center bg-[#f0a500] hover:bg-[#cf7500] text-white px-4 py-2 rounded-xl transition"
              >
                مشاهده جزئیات
              </Link>
            </div>
          </div>
        ))}

        {filteredAgents.length === 0 && (
          <p className="text-center text-gray-500 col-span-full mt-8">
            نماینده‌ای یافت نشد
          </p>
        )}
      </div>

      {/* Pagination (Static Placeholder For Now) */}
      <div className="mt-12 flex justify-center gap-2 text-sm">
        <button className="px-4 py-2 rounded-lg border border-[#e5e5e5] hover:bg-[#f4f4f4]">
          قبلی
        </button>
        <button className="px-4 py-2 rounded-lg bg-[#f0a500] text-white">
          1
        </button>
        <button className="px-4 py-2 rounded-lg border border-[#e5e5e5] hover:bg-[#f4f4f4]">
          2
        </button>
        <button className="px-4 py-2 rounded-lg border border-[#e5e5e5] hover:bg-[#f4f4f4]">
          بعدی
        </button>
      </div>
    </main>
  );
}
