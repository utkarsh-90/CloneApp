"use client";

import { useState } from "react";

interface VehicleCard {
  category: string;
  model: string;
  offer: string;
  backgroundGradient: string;
  backgroundImage?: string;
}

const vehicleCards: VehicleCard[] = [
  {
    category: "Midsize SUV",
    model: "Model Y",
    offer: "As Low as 0% APR Available",
    backgroundGradient: "linear-gradient(135deg, #4a5568 0%, #2d3748 100%)",
  },
  {
    category: "Sport Sedan",
    model: "Model 3",
    offer: "2.99% APR Available",
    backgroundGradient: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
  },
  {
    category: "Luxury Sedan",
    model: "Model S",
    offer: "Starting at $74,990",
    backgroundGradient: "linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)",
  },
  {
    category: "Luxury SUV",
    model: "Model X",
    offer: "Starting at $79,990",
    backgroundGradient: "linear-gradient(135deg, #059669 0%, #047857 100%)",
  },
  {
    category: "Truck",
    model: "Cybertruck",
    offer: "Reserve Now",
    backgroundGradient: "linear-gradient(135deg, #6b7280 0%, #4b5563 100%)",
  },
];

const VehicleCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % vehicleCards.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + vehicleCards.length) % vehicleCards.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="relative w-full bg-white pt-12 sm:pt-16 pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden">
          {/* Carousel Container */}
          <div
            className="flex gap-6 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(-${currentIndex} * (66.666% + 1.5rem)))`,
            }}
          >
            {vehicleCards.map((card, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full sm:w-2/3"
              >
              <div className="relative h-[500px] sm:h-[600px] lg:h-[650px] rounded-lg overflow-hidden shadow-xl group cursor-pointer">
                {/* Background */}
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                  style={{
                    background: card.backgroundGradient,
                  }}
                >
                  {/* Overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/70" />
                  
                  {/* Simulated road/landscape effect */}
                  <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-black/50 via-black/30 to-transparent" />
                  
                  {/* Light effect */}
                  <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-white/10 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  {/* Top Left - Category */}
                  <div className="text-white text-sm sm:text-base font-medium tracking-wide">
                    {card.category}
                  </div>

                  {/* Bottom Left - Model and Offer */}
                  <div className="space-y-3">
                    <h3 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-white leading-tight">
                      {card.model}
                    </h3>
                    <p className="text-white text-base sm:text-lg underline underline-offset-4 decoration-white/80">
                      {card.offer}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-8">
                      <button
                        className="px-8 py-3 bg-blue-600 text-white font-medium rounded text-sm sm:text-base hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Order Now
                      </button>
                      <button 
                        className="px-8 py-3 bg-white text-gray-900 font-medium rounded text-sm sm:text-base hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

          {/* Navigation Arrow - Right */}
          {currentIndex < vehicleCards.length - 1 && (
            <button
              onClick={nextSlide}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white backdrop-blur-sm flex items-center justify-center transition-all duration-300 shadow-xl group border border-gray-100"
              aria-label="Next slide"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800 group-hover:scale-110 transition-transform"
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
          )}

          {/* Navigation Arrow - Left */}
          {currentIndex > 0 && (
            <button
              onClick={prevSlide}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white backdrop-blur-sm flex items-center justify-center transition-all duration-300 shadow-xl group border border-gray-100"
              aria-label="Previous slide"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800 group-hover:scale-110 transition-transform"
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
          )}
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2.5 mt-6 mb-6">
          {vehicleCards.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? "w-3 h-3 bg-gray-800"
                  : "w-2.5 h-2.5 bg-gray-400 hover:bg-gray-600"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VehicleCarousel;
