
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const description =
  "SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers provide authenticated skill assessments, giving you instant access to verified reports—eliminating the need for lengthy technical interviews.";

function AnimatedImage({
  src,
  alt,
  rotate,
  delay = 0,
}: {
  src: string;
  alt: string;
  rotate: number;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      animate={
        shouldReduceMotion
          ? {}
          : {
              y: [0, -10, 0],
              rotate: [rotate, rotate + 2, rotate],
            }
      }
      transition={{
        opacity: { duration: 0.7, delay },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
        rotate: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      whileHover={
        shouldReduceMotion
          ? {}
          : { scale: 1.04, rotate: 0 }
      }
      className="relative mx-auto w-full max-w-[230px] aspect-[3/4] overflow-hidden rounded-xl shadow-xl"
      style={{ rotate: shouldReduceMotion ? rotate : undefined }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 45vw, 230px"
        className="object-cover"
      />
    </motion.div>
  );
}

function Content() {
  return (
    <div className="z-10 mx-auto max-w-md text-center">
      <h2 className="mb-4 text-2xl font-bold leading-tight text-[#00418d] md:text-3xl">
        Authenticate Skills,
        <br />
        Simplify Hiring
      </h2>

      <p className="text-sm leading-7 text-gray-700 md:text-base">
        {description}
      </p>
    </div>
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <section className="overflow-hidden bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl space-y-20 px-5 md:space-y-28 md:px-8">

        {/* First Animation Row */}
        <div className="grid grid-cols-2 items-center gap-x-5 gap-y-8 md:grid-cols-[1fr_1.2fr_1fr] md:gap-10">
          <AnimatedImage
            src="/images/homepage/skills_1.png"
            alt="Professional working in a digital technology environment"
            rotate={-9}
          />

          <div className="col-span-2 row-start-2 md:col-span-1 md:row-start-auto">
            <Content />
          </div>

          <AnimatedImage
            src="/images/homepage/skills_3.png"
            alt="Professional working at a workstation"
            rotate={9}
            delay={0.4}
          />
        </div>

        {/* Second Animation Row */}
        <div className="grid grid-cols-2 items-center gap-x-5 gap-y-8 md:grid-cols-[1fr_1.2fr_1fr] md:gap-10">
          <AnimatedImage
            src="/images/homepage/skills_2.png"
            alt="Professional in a technology workspace"
            rotate={8}
            delay={0.2}
          />

          <div className="col-span-2 row-start-2 md:col-span-1 md:row-start-auto">
            <Content />
          </div>

          <AnimatedImage
            src="/images/homepage/skills_4.png"
            alt="Business professional using a digital interface"
            rotate={-8}
            delay={0.6}
          />
        </div>

      </div>
    </section>
  );
}
