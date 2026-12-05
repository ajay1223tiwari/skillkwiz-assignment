"use client";

import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative isolate min-h-[640px] overflow-hidden bg-[#06295b] pt-24 text-white md:min-h-[690px]">
        <video className="absolute inset-0 -z-20 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster="/images/homepage/1.png" aria-label="SkillKwiz platform background video">
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#001b43]/90 via-[#003b78]/75 to-[#003b78]/35" />
        <div className="mx-auto grid min-h-[540px] max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#ffcf62]">SkillKwiz · Skill Assessment Solutions</p>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">The World’s Largest Skill Assessment Library</h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/90">SkillKwiz provides innovative skill assessment solutions for recruitment and employee development.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services" className="rounded-full bg-[#f73c5c] px-8 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#df2949]">Get Started</Link>
              <Link href="/about" className="rounded-full border border-white/80 px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-[#003b78]">Learn More</Link>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <Image src="/images/homepage/home_globe.gif" alt="Animated SkillKwiz global assessment network" width={500} height={500} unoptimized className="w-full max-w-md drop-shadow-2xl" priority />
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-6">
        <div className="overflow-hidden rounded-2xl shadow-xl">
          <Image src="/images/homepage/call-center-img.png" alt="Candidates completing assessments in a secure support environment" width={1280} height={1023} className="h-auto max-h-[430px] w-full object-cover object-center" />
        </div>
        <div className="mt-8 rounded-xl bg-[#f6c648] px-6 py-5 text-center text-[#00418d] shadow-md">
          <h2 className="text-xl font-bold md:text-2xl">SkillKwiz – Verified Skills, Simplified Hiring</h2>
        </div>
      </section>

      <div className="py-12"><LetterCarousel /></div>
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
