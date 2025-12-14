"use client";

import { useState } from "react";

interface EnergyCard {
  title: string;
  subtitle: string;
  backgroundGradient: string;
  imageGradient: string;
}

const energyCards: EnergyCard[] = [
  {
    title: "Solar Panels",
    subtitle: "Power Your Home and Reduce Your Electricity Bill",
    backgroundGradient: "linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)",
    imageGradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
  },
  {
    title: "Powerwall",
    subtitle: "Keep Your Lights On During Outages",
    backgroundGradient: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)",
    imageGradient: "linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)",
  },
  {
    title: "Solar Roof",
    subtitle: "Transform Your Roof and Generate Clean Energy",
    backgroundGradient: "linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)",
    imageGradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
  },
];

const EnergyCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % energyCards.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + energyCards.length) % energyCards.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const currentCard = energyCards[currentIndex];

  return (
    <section className="relative w-full bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden">
          {/* Carousel Container */}
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(-${currentIndex} * (66.666% + 1.5rem)))`,
            }}
          >
            {energyCards.map((card, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full sm:w-2/3 px-3"
              >
                <div className="relative h-[500px] sm:h-[600px] rounded-lg overflow-hidden shadow-xl group">
                  {/* Background */}
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    style={{
                      background: card.backgroundGradient,
                    }}
                  >
                    {/* Image Area - Top */}
                    <div
                      className="absolute top-0 left-0 right-0 h-3/5"
                      style={{
                        background: card.imageGradient,
                      }}
                    >
                      {/* Overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
                      
                      {/* Simulated content based on card type */}
                      {index === 0 ? (
                        // Solar Panels - Roof with panels
                        <>
                          {/* Roof structure */}
                          <div className="absolute bottom-0 left-0 right-0 h-2/3">
                            {/* Roof tiles */}
                            <div className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-b from-gray-800/60 to-gray-900/80">
                              {/* Solar panels */}
                              <div className="absolute top-8 left-1/4 w-1/2 h-24 bg-gray-900/90 rounded shadow-2xl" />
                              <div className="absolute top-8 right-1/4 w-1/4 h-24 bg-gray-900/90 rounded shadow-2xl" />
                              <div className="absolute top-36 left-1/3 w-1/3 h-24 bg-gray-900/90 rounded shadow-2xl" />
                            </div>
                          </div>
                          {/* Sky */}
                          <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-blue-300/30 to-transparent" />
                        </>
                      ) : index === 1 ? (
                        // Powerwall - Modern wall with window
                        <>
                          {/* Wall */}
                          <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-gray-50/80 to-gray-100/90">
                            {/* Window frame */}
                            <div className="absolute top-8 right-8 w-32 h-40 border-4 border-gray-800/40 rounded-lg shadow-xl">
                              <div className="absolute inset-2 bg-blue-200/30 rounded" />
                            </div>
                            {/* Powerwall unit */}
                            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-40 h-32 bg-gray-800/90 rounded-lg shadow-2xl">
                              <div className="absolute inset-2 border-2 border-gray-600 rounded" />
                            </div>
                          </div>
                        </>
                      ) : (
                        // Solar Roof
                        <>
                          <div className="absolute bottom-0 left-0 right-0 h-2/3">
                            <div className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-b from-gray-700/60 to-gray-800/80">
                              <div className="absolute top-4 left-1/4 w-1/2 h-20 bg-gray-900/90 rounded shadow-2xl" />
                              <div className="absolute top-28 left-1/3 w-1/3 h-20 bg-gray-900/90 rounded shadow-2xl" />
                            </div>
                          </div>
                          <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-blue-300/30 to-transparent" />
                        </>
                      )}
                    </div>

                    {/* Text Overlay - Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-black/80 via-black/60 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 lg:p-10">
                    <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3">
                      {card.title}
                    </h3>
                    <p className="text-lg sm:text-xl text-white/90 mb-6">
                      {card.subtitle}
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button className="px-8 py-3 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                        Order Now
                      </button>
                      <button className="px-8 py-3 bg-white text-gray-900 font-medium rounded hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg border border-gray-200">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrow - Right */}
          {currentIndex < energyCards.length - 1 && (
            <button
              onClick={nextSlide}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded bg-white/90 hover:bg-white backdrop-blur-sm flex items-center justify-center transition-all duration-300 shadow-xl group border border-gray-100"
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
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded bg-white/90 hover:bg-white backdrop-blur-sm flex items-center justify-center transition-all duration-300 shadow-xl group border border-gray-100"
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
        <div className="flex justify-center gap-2.5 mt-8">
          {energyCards.map((_, index) => (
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

export default EnergyCarousel;
