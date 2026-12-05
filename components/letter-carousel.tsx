"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides: CarouselSlide[] = [
     {
    letters: ["S", "K", "I", "L", "L"],
    title: "The World’s Largest Skill Assessment Library",
    description:
      "SkillKwiz provides innovative skill assessment solutions for recruitment and employee development.",
    backgroundImage:
      "/images/homepage/Carousel/Drivers%20License.jpg",
    
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "The World’s Largest Skill Assessment Library",
    description:
      "SkillKwiz provides innovative skill assessment solutions for recruitment and employee development.",
    backgroundImage:
      "/images/homepage/Carousel/Pick%20-%20Laptop.jpg",
    
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "The World’s Largest Skill Assessment Library",
    description:
      "SkillKwiz provides innovative skill assessment solutions for recruitment and employee development.",
    backgroundImage:
      "/images/homepage/Carousel/Secure%20Center.jpg",
   
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "The World’s Largest Skill Assessment Library",
    description:
      "SkillKwiz provides innovative skill assessment solutions for recruitment and employee development.",
    backgroundImage:
      "/images/homepage/Carousel/Skill%20Library.jpg",
    
    },
  ];

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setTimeout(() => setIsAnimating(false), 400);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide, isAnimating]);

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="relative overflow-hidden rounded-xl bg-white shadow-lg">
        <div className="relative h-[340px] w-full md:h-[360px]">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full"
                  : "opacity-0 translate-x-full"
              }`}
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={slide.backgroundImage || "/placeholder.svg"}
                  alt={`${slide.title} background`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#001b43]/75 via-[#003b78]/55 to-[#001b43]/60"></div>
              </div>

              <div className="flex flex-col h-full relative z-10">
                {/* Letters row */}
                <div className="flex flex-wrap justify-center items-center py-8 gap-3 md:gap-4">
                  {slide.letters.map((letter, letterIndex) => (
                    <div
                      key={letterIndex}
                      className="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#0066cc] text-white text-3xl md:text-4xl font-bold rounded-lg shadow-md transform hover:scale-110 transition-transform"
                    >
                      {letter}
                    </div>
                  ))}
                </div>

                {/* Content */}
                <div className="text-center px-6 py-2">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow">
                    {slide.title}
                  </h3>
                  <p className="mx-auto max-w-2xl text-white/95 drop-shadow">{slide.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-[#00418d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                index === currentSlide ? "bg-[#f73e5d] w-8" : "bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
