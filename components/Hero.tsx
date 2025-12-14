"use client";

import { useState, useEffect } from "react";

interface HeroSlide {
  model: string;
  title: string;
  subtitle: string;
  note?: string;
  backgroundGradient: string;
  accentColor: string;
}

const heroSlides: HeroSlide[] = [
  {
    model: "Model 3",
    title: "Lease From $299/mo",
    subtitle: "With $1,500 Down",
    note: "Lease Prices Increase on December 26",
    backgroundGradient: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)",
    accentColor: "#3b82f6",
  },
  {
    model: "Model Y",
    title: "Lease From $449/mo",
    subtitle: "With $0 Down",
    note: "Lease Prices Increase on December 26",
    backgroundGradient: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #c084fc 100%)",
    accentColor: "#3b82f6",
  },
  {
    model: "Model S",
    title: "Starting at $74,990",
    subtitle: "After Federal Tax Credit",
    backgroundGradient: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 50%, #38bdf8 100%)",
    accentColor: "#3b82f6",
  },
  {
    model: "Model X",
    title: "Starting at $79,990",
    subtitle: "After Federal Tax Credit",
    backgroundGradient: "linear-gradient(135deg, #065f46 0%, #10b981 50%, #34d399 100%)",
    accentColor: "#3b82f6",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000); // Resume auto-play after 10s
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  const currentHeroSlide = heroSlides[currentSlide];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background with gradient overlay */}
      <div
        className="absolute inset-0 transition-all duration-1000 ease-in-out"
        style={{
          background: currentHeroSlide.backgroundGradient,
        }}
      >
        {/* Animated gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
        {/* Simulated cityscape silhouette with animated effect */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />
        {/* Light rays effect */}
        <div className="absolute inset-0 bg-gradient-radial from-white/5 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div key={currentSlide} className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        {/* Main Title with enhanced styling */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-white mb-4 tracking-tight animate-fade-in drop-shadow-2xl">
          {currentHeroSlide.model}
        </h1>

        {/* Subtitle */}
        <div className="mb-2 animate-fade-in-delay">
          <p className="text-lg sm:text-xl md:text-2xl text-white/95 font-light">
            {currentHeroSlide.title}
          </p>
          {currentHeroSlide.subtitle && (
            <p className="text-base sm:text-lg md:text-xl text-white/90 font-light mt-1">
              {currentHeroSlide.subtitle}
            </p>
          )}
        </div>

        {/* Note */}
        {currentHeroSlide.note && (
          <p className="text-sm sm:text-base text-white/80 mb-8 animate-fade-in-delay-2">
            {currentHeroSlide.note}
          </p>
        )}

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6 animate-fade-in-delay-2">
          <button
            className="px-10 py-3.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl min-w-[160px] text-base"
            style={{ backgroundColor: currentHeroSlide.accentColor }}
          >
            Order Now
          </button>
          <button className="px-10 py-3.5 bg-white/95 text-black font-medium rounded-md hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl min-w-[160px] text-base border border-white/20">
            Learn More
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md flex items-center justify-center transition-all duration-300 group border border-white/10"
        aria-label="Previous slide"
      >
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-white group-hover:scale-110 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md flex items-center justify-center transition-all duration-300 group border border-white/10"
        aria-label="Next slide"
      >
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 text-white group-hover:scale-110 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-3 h-3 bg-white shadow-lg"
                : "w-2.5 h-2.5 bg-white/60 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black/30 z-20">
        <div
          className="h-full bg-white/90 transition-all duration-5000 ease-linear shadow-sm"
          style={{
            width: isAutoPlaying ? "100%" : "0%",
          }}
          key={currentSlide}
        />
      </div>
    </section>
  );
};

export default Hero;
