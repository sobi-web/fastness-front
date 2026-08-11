export async function generateMetadata({ params }) {
  const { id } = params;

  const course = {
    title: "دوره تغذیه و تناسب اندام",
    description: "برنامه کامل تغذیه و تمرین تحت نظر مربی متخصص.",
    image: "/og-course-default.jpg",
  };

  return {
    title: `Fastness - ${course.title}`,
    description: course.description,
    keywords: `دوره آنلاین, تناسب اندام, برنامه غذایی, تمرین, Fastness, ${course.title}`,
    openGraph: {
      title: `Fastness - ${course.title}`,
      description: course.description,
      url: `https://fastness.com/courses/${id}`,
      siteName: "Fastness",
      images: [
        {
          url: course.image,
          width: 1200,
          height: 630,
          alt: course.title,
        },
      ],
      locale: "fa_IR",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `Fastness - ${course.title}`,
      description: course.description,
      images: [course.image],
    },
  };
}

export default function CourseDetailLayout({ children }) {
  return <>{children}</>;
}
