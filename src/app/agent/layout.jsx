export async function generateMetadata() {
  return {
    title: "Fastness - پنل مربی",
    description:
      "پنل مربیان و کارشناسان Fastness برای مدیریت شاگردها، مشاوره‌ها و برنامه‌های تغذیه و تمرین",
    keywords:
      "پنل مربی, مربی آنلاین, برنامه تمرین, برنامه تغذیه, Fastness, مدیریت شاگرد",
    openGraph: {
      title: "Fastness - پنل مربی",
      description:
        "مدیریت شاگردها، مشاهده پیشرفت‌ها و ساخت برنامه‌های شخصی‌سازی شده در Fastness",
      url: "https://fastness.com/agent",
      siteName: "Fastness",
      images: [
        {
          url: "/og-agent-panel.jpg",
          width: 1200,
          height: 630,
          alt: "Fastness Agent Panel",
        },
      ],
      locale: "fa_IR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Fastness - پنل مربی",
      description:
        "پنل مربیان Fastness برای مدیریت شاگردها و برنامه‌های تمرینی و تغذیه",
      images: ["/og-agent-panel.jpg"],
    },
  };
}

export default function AgentLayout({ children }) {
  return <>{children}</>;
}
