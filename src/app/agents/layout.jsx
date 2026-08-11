export async function generateMetadata() {
  return {
    title: "Fastness - نمایندگان رسمی",
    description: "مشاهده و پیدا کردن نمایندگان رسمی Fastness در شهرها و مناطق مختلف با اطلاعات تماس و موقعیت مکانی",
    keywords: "نماینده Fastness, نمایندگی, شهر, موقعیت مکانی, Fastness, خدمات",
    openGraph: {
      title: "Fastness - نمایندگان رسمی",
      description: "لیست نمایندگان رسمی Fastness با قابلیت جستجو و فیلتر بر اساس شهر و منطقه",
      url: "https://fastness.com/agents",
      siteName: "Fastness",
      images: [
        {
          url: "/og-agents.jpg", 
          width: 1200,
          height: 630,
          alt: "Fastness - نمایندگان رسمی",
        },
      ],
      locale: "fa_IR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Fastness - نمایندگان رسمی",
      description: "لیست نمایندگان رسمی Fastness با قابلیت جستجو و فیلتر بر اساس شهر و منطقه",
      images: ["/og-agents.jpg"],
    },
  };
}

export default function AgentsLayout({ children }) {
  return <>{children}</>;
}
