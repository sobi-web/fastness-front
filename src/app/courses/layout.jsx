export async function generateMetadata() {
  return {
    title: "Fastness - دوره‌های تخصصی تناسب اندام و تغذیه",
    description:
      "در Fastness می‌توانید دوره‌های تخصصی تناسب اندام، تغذیه و سبک زندگی سالم را بر اساس هدف و توان فردی خود مشاهده و انتخاب کنید.",
    keywords:
      "دوره تناسب اندام, برنامه غذایی, آموزش تغذیه, مربی آنلاین, Fastness, فیتنس, سلامت",
    openGraph: {
      title: "Fastness - دوره‌های تخصصی",
      description:
        "مشاهده و ثبت‌نام در دوره‌های تخصصی تناسب اندام و تغذیه با نظارت مربیان و متخصصین Fastness.",
      url: "https://fastness.com/courses",
      siteName: "Fastness",
      images: [
        {
          url: "/og-courses.jpg",
          width: 1200,
          height: 630,
          alt: "Fastness - دوره‌های تخصصی",
        },
      ],
      locale: "fa_IR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Fastness - دوره‌های تخصصی",
      description:
        "مشاهده و ثبت‌نام در دوره‌های تخصصی تناسب اندام و تغذیه در Fastness.",
      images: ["/og-courses.jpg"],
    },
  };
}

export default function CoursesLayout({ children }) {
  return <>{children}</>;
}
