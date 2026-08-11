"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useParams } from "next/navigation";
import Link from "next/link";
import AgentDetail from "@/components/agents/AgentDetail";

// Mock Data
const allAgents = [
  {
    id: 1,
    name: "رضا حسینی",
    city: "تهران",
    phone: "+98 912 000 0001",
    email: "test@gmail.com",
    verified: true,
    image: "https://placehold.co/400x400/1a1c20/f0a500?text=Agent+1",
    mapLink: "https://goo.gl/maps/example1",
    description:
      "رضا حسینی با سابقه چندین سال فعالیت در زمینه خدمات Fastness، آماده پاسخگویی به نیازهای مشتریان و ارائه راهنمایی‌های تخصصی می‌باشد.",
  },
  {
    id: 2,
    name: "مریم احمدی",
    city: "مشهد",
    phone: "+98 912 000 0002",
    verified: false,
    image: "https://placehold.co/400x400/1a1c20/f0a500?text=Agent+2",
    mapLink: "https://goo.gl/maps/example2",
    description:
      "مریم احمدی، نماینده رسمی Fastness در مشهد، مسئول ارائه خدمات مشاوره و پشتیبانی مشتریان منطقه می‌باشد.",
  },
  {
    id: 3,
    name: "سعید محمدی",
    city: "اصفهان",
    phone: "+98 912 000 0003",
    verified: true,
    image: "https://placehold.co/400x400/1a1c20/f0a500?text=Agent+3",
    mapLink: "https://goo.gl/maps/example3",
    description:
      "سعید محمدی نماینده فعال Fastness در اصفهان، با تجربه در ارائه خدمات و راهنمایی به مشتریان.",
  },
];

export default function AgentDetailPage() {
  const { id } = useParams();
  const agent = allAgents.find((a) => a.id === Number(id));

  if (!agent) {
    return (
      <>
        <Header />
        <main className="max-w-[800px] mx-auto p-6 pt-[72px] mb-12 text-center">
          <h1 className="text-2xl font-bold text-[#1a1c20] mt-12">
            نماینده‌ای یافت نشد
          </h1>
          <p className="mt-4 text-gray-500">
            لطفاً دوباره تلاش کنید یا به صفحه نمایندگان بازگردید.
          </p>
          <Link
            href="/agents"
            className="mt-6 inline-block px-6 py-3 bg-[#f0a500] hover:bg-[#cf7500] text-white rounded-xl transition"
          >
            بازگشت به نمایندگان
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <AgentDetail agent={agent} />
      <Footer />
    </>
  );
}
