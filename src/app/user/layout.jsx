export async function generateMetadata() {
  return {
    title: "Fastness - پنل کاربری",
    description: "پنل کاربری Fastness برای مشاهده دوره‌ها، پیشرفت و مدیریت اطلاعات شخصی",
    keywords: "پنل کاربر, دوره آنلاین, تغذیه, مربی‌گری, Fastness, پیشرفت",
    openGraph: {
      title: "Fastness - پنل کاربری",
      description: "پنل کاربری Fastness برای مشاهده دوره‌ها، پیشرفت و مدیریت اطلاعات شخصی",
      url: "https://fastness.com/user",
      siteName: "Fastness",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Fastness - پنل کاربری",
        },
      ],
      locale: "fa_IR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Fastness - پنل کاربری",
      description: "پنل کاربری Fastness برای مشاهده دوره‌ها، پیشرفت و مدیریت اطلاعات شخصی",
      images: ["/og-image.jpg"],
    },
  };
}

export default function UserLayout({ children }) {
  return <>{children}</>;
}
