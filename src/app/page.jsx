"use client";

import { NextSeo } from "next-seo";
import { Metadata } from 'next'
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TestimonialsSlider from "@/components/home/TestimonialsSlider";
import HeroSection from "@/components/home/HeroSection";
import DoctorIntro from "@/components/home/DoctorIntro";
import TeamAndGoals from "@/components/home/TeamAndGoals";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import UsersResults from "@/components/home/UsersResults";

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-[#f4f4f4] min-h-screen pt-[72px]">
        <HeroSection />
        <DoctorIntro />
        <TeamAndGoals />
        <FeaturedCourses />
        <UsersResults />
        <TestimonialsSlider />
      </main>
      <Footer />
    </>
  );
}
