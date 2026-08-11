import "./globals.css";

export async function generateMetadata() {
  return {
    title: "Fastness - پلتفرم تخصصی تغذیه و مربی‌گری ورزشی",
    description: "دوره‌ها، مربیان و برنامه‌های شخصی‌سازی‌شده تغذیه و ورزش در Fastness",
    keywords: "تغذیه, مربی‌گری, دوره آنلاین, Fastness, سلامت, ورزش",
    openGraph: {
      title: "Fastness",
      description: "پلتفرم تخصصی تغذیه و مربی‌گری ورزشی با دوره‌های آنلاین",
      url: "https://fastness.com",
      siteName: "Fastness",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Fastness",
        },
      ],
      locale: "fa_IR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Fastness",
      description: "پلتفرم تخصصی تغذیه و مربی‌گری ورزشی با دوره‌های آنلاین",
      images: ["/og-image.jpg"],
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
