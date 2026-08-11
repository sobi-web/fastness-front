import Image from "next/image";
import {
  MapPinIcon,
  CheckCircleIcon,
  PhoneIcon,
  EnvelopeIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

export default function AgentDetail({ agent }) {
  return (
    <main className="max-w-[1000px] mx-auto px-4 py-16 pt-[72px] text-[#1a1c20]">
      <div className="flex flex-col lg:flex-row gap-10 mt-12">
        {/* Image */}
        <div className="w-full lg:w-1/3 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={agent.image}
            alt={agent.name}
            width={400}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{agent.name}</h1>
            {agent.verified && (
              <span className="flex items-center gap-1 text-green-500 text-sm">
                <CheckCircleIcon className="w-5 h-5" /> تایید شده
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6">
            <span className="flex items-center gap-1 bg-[#f0a500] text-white px-3 py-1 rounded-lg text-sm font-semibold">
              <MapPinIcon className="w-4 h-4" /> {agent.city}
            </span>
            <a
              href={agent.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#f0a500] hover:text-[#cf7500] transition text-sm mt-2 sm:mt-0"
            >
              مشاهده موقعیت
            </a>
          </div>

          <section className="mt-6">
            <h2 className="text-xl font-semibold mb-3 border-r-4 border-[#f0a500] pr-3">
              درباره نماینده
            </h2>
            <p className="text-[15px] opacity-90 leading-7">
              {agent.description}
            </p>
          </section>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/agents"
              className="px-6 py-3 bg-[#f0a500] hover:bg-[#cf7500] text-white rounded-xl transition"
            >
              بازگشت به نمایندگان
            </Link>
            <a
              href={`tel:${agent.phone}`}
              className="px-6 py-3 bg-[#1a1c20] hover:bg-[#333] text-white rounded-xl transition"
            >
              تماس با نماینده
            </a>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <section className="bg-white rounded-2xl shadow-md p-6 my-10">
        <h2 className="text-xl font-semibold mb-4 border-r-4 border-[#f0a500] pr-3">
          اطلاعات تماس
        </h2>
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2">
            <PhoneIcon className="w-5 h-5 text-[#f0a500]" /> {agent.phone}
          </p>
          <p className="flex items-center gap-2">
            <EnvelopeIcon className="w-5 h-5 text-[#f0a500]" /> {agent.email}
          </p>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-white rounded-2xl shadow-md p-6 mb-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold mb-4 border-r-4 border-[#f0a500] pr-3">
            موقعیت مکانی نماینده
          </h2>

          <a
            href={agent.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#f0a500] hover:bg-[#cf7500] text-white px-4 py-2 rounded-xl transition"
          >
            <EyeIcon className="w-5 h-5 text-white" />
            مشاهده در گوگل مپ
          </a>
        </div>

        <div className="w-full h-64 md:h-96 rounded-xl overflow-hidden mb-4">
          <iframe
            src={`https://www.google.com/maps?q=${agent.lat},${agent.lng}&z=15&output=embed`}
            width="100%"
            height="100%"
            className="border-0"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </main>
  );
}
