// agents/[id]/layout.jsx یا جداگانه داخل page.jsx می‌تونی استفاده کنی
export async function generateMetadata({ params }) {
  const { id } = params;

  // ✅ Mock data
  const allAgents = [
    {
      id: 1,
      name: "رضا حسینی",
      city: "تهران",
      description:
        "رضا حسینی با سابقه چندین سال فعالیت در زمینه خدمات Fastness، آماده پاسخگویی به نیازهای مشتریان و ارائه راهنمایی‌های تخصصی می‌باشد.",
      image: "/og-agent-1.jpg",
    },
    {
      id: 2,
      name: "مریم احمدی",
      city: "مشهد",
      description:
        "مریم احمدی، نماینده رسمی Fastness در مشهد، مسئول ارائه خدمات مشاوره و پشتیبانی مشتریان منطقه می‌باشد.",
      image: "/og-agent-2.jpg",
    },
    {
      id: 3,
      name: "سعید محمدی",
      city: "اصفهان",
      description:
        "سعید محمدی نماینده فعال Fastness در اصفهان، با تجربه در ارائه خدمات و راهنمایی به مشتریان.",
      image: "/og-agent-3.jpg",
    },
  ];

  const agent = allAgents.find((a) => a.id === Number(id)) || allAgents[0];

  return {
    title: `Fastness - ${agent.name}`,
    description: agent.description,
    keywords: `نماینده Fastness, ${agent.name}, ${agent.city}, خدمات مشتریان, Fastness`,
    openGraph: {
      title: `Fastness - ${agent.name}`,
      description: agent.description,
      url: `https://fastness.com/agents/${id}`,
      siteName: "Fastness",
      images: [
        {
          url: agent.image,
          width: 1200,
          height: 630,
          alt: agent.name,
        },
      ],
      locale: "fa_IR",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `Fastness - ${agent.name}`,
      description: agent.description,
      images: [agent.image],
    },
  };
}

export default function AgentDetailLayout({ children }) {
  return <>{children}</>;
}
