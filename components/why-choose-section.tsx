
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const cards = [
  {
    title: "Skill Library",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    image: "/images/homepage/books.gif",
    rotation: -6,
  },
  {
    title: "Secure Testing",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    image: "/images/homepage/guard.gif",
    rotation: 0,
  },
  {
    title: "Flexible Pricing",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    image: "/images/homepage/dollar.gif",
    rotation: 6,
  },
];

export default function WhyChooseSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden py-16 md:py-24 text-white">

      {/* Full section background */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          fill
          priority={false}
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Background overlay */}
      <div className="absolute inset-0 -z-10 bg-[#003b80]/75" />

      {/* Globe animation */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 -z-0 flex justify-center opacity-30">
        <Image
          src="/images/homepage/home_globe.gif"
          alt=""
          width={700}
          height={400}
          unoptimized
          className="w-full max-w-3xl object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">

        {/* Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">
            Why Choose Skill
            <span className="text-[#f73c5c]">Kwiz</span>?
          </h2>

          <p className="mx-auto max-w-3xl text-sm leading-7 text-white/90 md:text-base">
            Discover our unique value propositions designed to enhance your
            recruitment strategy.
            <br />
            Experience the difference SkillKwiz can make in your organization.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-3 md:gap-8">

          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 45 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              className="h-full"
            >
              <motion.div
                whileHover={
                  reduceMotion
                    ? {}
                    : { y: -12, scale: 1.03, rotate: 0 }
                }
                transition={{ duration: 0.3 }}
                className="mx-auto flex h-full min-h-[360px] max-w-sm flex-col rounded-xl bg-white p-7 text-black shadow-2xl md:min-h-[390px]"
                style={{
                  rotate: reduceMotion ? 0 : card.rotation,
                }}
              >
                {/* Animated GIF */}
                <div className="mb-5 flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#c3dfff]">
                    <Image
                      src={card.image}
                      alt=""
                      width={80}
                      height={80}
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                <h3 className="mb-4 text-center text-xl font-bold text-[#00418d]">
                  {card.title}
                </h3>

                <p className="text-center text-sm leading-6 text-gray-700">
                  {card.description}
                </p>
              </motion.div>
            </motion.div>
          ))}

        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mt-20 text-center"
        >
          <h3 className="mb-4 text-2xl font-bold md:text-3xl">
            Join the Talent Revolution
          </h3>

          <p className="mx-auto mb-8 max-w-2xl text-sm leading-7 text-white/90">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>

          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-md bg-[#f7d03e] px-8 py-3 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-300 hover:shadow-lg"
          >
            Get Started
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
