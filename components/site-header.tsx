
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-3">
      <nav className="mx-auto flex min-h-[104px] w-full max-w-7xl items-center justify-between rounded-b-2xl bg-[#172e61]/95 px-3 sm:px-5 py-2 shadow-lg backdrop-blur-md">

        {/* SkillKwiz Logo */}
        <Link
          href="/"
          aria-label="SkillKwiz Home"
          className="relative block h-[88px] w-[190px] sm:w-[220px] shrink-0 overflow-hidden"
        >
          <Image
            src="/images/skillkwiz-logo.svg"
            alt="SkillKwiz - How much do you know?"
            width={500}
            height={500}
            priority
            className="absolute left-0 top-[-65px] h-[220px] w-[220px] max-w-none object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-3 text-sm lg:text-base font-medium transition-colors duration-300 ${
                pathname === link.href
                  ? "text-yellow-400"
                  : "text-white hover:text-yellow-300"
              }`}
            >
              {link.name}
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-full origin-left bg-yellow-400 transition-transform duration-300 ${
                  pathname === link.href ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-7 w-7" />
          ) : (
            <Menu className="h-7 w-7" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="absolute left-3 right-3 top-full flex flex-col items-center gap-2 rounded-b-2xl bg-[#172e61] px-4 py-5 shadow-lg md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`w-full py-3 text-center text-base font-medium ${
                pathname === link.href
                  ? "text-yellow-400"
                  : "text-white hover:text-yellow-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
