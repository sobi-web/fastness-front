"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useParams } from "next/navigation";
import CourseDetail from "@/components/courses/CourseDetail";

export default function CourseDetailPage() {
  const { id } = useParams();

  return (
    <>
      <Header />
      <CourseDetail id={id} />
      <Footer />
    </>
  );
}
