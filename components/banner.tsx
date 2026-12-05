
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/homepage/1.png",
    alt: "SkillKwiz digital network banner",
  },
  {
    image: "/images/homepage/2.png",
    alt: "SkillKwiz secure assessment support banner",
  },
  {
    image: "/images/homepage/3.png",
    alt: "SkillKwiz assessment services banner",
  },
  {
    image: "/images/homepage/4.png",
    alt: "SkillKwiz technology network banner",
  },
];

export default function Banner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="w-full bg-[#06295b] pt-[116px]">
      {/* Banner image area starts below fixed header */}
      <div className="relative isolate mx-auto min-h-[480px] w-full max-w-7xl overflow-hidden bg-[#06295b] text-white md:min-h-[540px]">

        {/* Background Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ${
              active === index
                ? "z-0 opacity-100"
                : "z-[-1] opacity-0"
            }`}
            aria-hidden={active !== index}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 1280px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[#001b43]/60" />
          </div>
        ))}

        {/* Banner Content */}
        <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl flex-col items-start justify-center px-6 py-16 md:min-h-[540px] md:px-12">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#ffcf62]">
            SkillKwiz
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            The World’s Largest Skill Assessment Library
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/90 md:text-lg">
            SkillKwiz provides innovative skill assessment solutions for
            recruitment and employee development.
          </p>

          <Link
            href="/services"
            className="mt-8 inline-flex rounded-full bg-[#f73c5c] px-8 py-3 font-semibold text-white transition hover:bg-[#df2949]"
          >
            Get Started
          </Link>
        </div>

        {/* Slide Navigation */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show banner ${index + 1}`}
              aria-pressed={active === index}
              className={`h-2.5 rounded-full transition-all ${
                active === index
                  ? "w-8 bg-[#ff9d00]"
                  : "w-2.5 bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
