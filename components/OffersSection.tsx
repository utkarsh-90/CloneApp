"use client";

interface OfferCard {
  title: string;
  description: string;
  buttonText: string;
  backgroundGradient: string;
  imageGradient: string;
}

const offerCards: OfferCard[] = [
  {
    title: "Current Offers",
    description: "Explore limited-time offers on Tesla vehicles.",
    buttonText: "Learn More",
    backgroundGradient: "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
    imageGradient: "linear-gradient(135deg, #3b82f6 0%, #1e40af 50%, #dc2626 100%)",
  },
  {
    title: "American Heroes",
    description: "$500 off for military, first responders, healthcare, teachers and students.",
    buttonText: "Learn More",
    backgroundGradient: "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
    imageGradient: "linear-gradient(135deg, #dc2626 0%, #ffffff 50%, #3b82f6 100%)",
  },
];

const OffersSection = () => {
  return (
    <section className="relative w-full bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {offerCards.map((card, index) => (
            <div
              key={index}
              className="relative bg-gray-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row h-full min-h-[450px] sm:min-h-[500px]">
                {/* Left Side - Content */}
                <div className="flex-1 flex flex-col justify-center p-8 sm:p-10 lg:p-12 space-y-6">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                    {card.title}
                  </h2>
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                    {card.description}
                  </p>
                  <div className="pt-2">
                    <button className="px-8 py-3 bg-white text-gray-900 font-medium rounded-md hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-sm hover:shadow-md">
                      {card.buttonText}
                    </button>
                  </div>
                </div>

                {/* Right Side - Image */}
                <div className="w-full md:w-2/5 h-64 md:h-auto relative flex-shrink-0">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: card.imageGradient,
                    }}
                  >
                    {/* Overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/20" />
                    
                    {/* Simulated vehicle silhouettes */}
                    <div className="absolute inset-0 flex items-end justify-center pb-6 sm:pb-8">
                      <div className="w-full h-4/5 flex items-end justify-center gap-1.5 sm:gap-2 px-2">
                        {/* Vehicle shapes */}
                        {index === 0 ? (
                          // Current Offers - Multiple vehicles (5 vehicles)
                          <>
                            <div className="w-12 h-16 sm:w-14 sm:h-20 bg-blue-600/90 rounded-t-lg transform rotate-12 shadow-lg" />
                            <div className="w-12 h-16 sm:w-14 sm:h-20 bg-white/90 rounded-t-lg transform -rotate-6 shadow-lg" />
                            <div className="w-16 h-20 sm:w-18 sm:h-24 bg-gray-700/90 rounded-t-lg transform rotate-3 shadow-lg" />
                            <div className="w-12 h-16 sm:w-14 sm:h-20 bg-gray-600/90 rounded-t-lg transform -rotate-12 shadow-lg" />
                            <div className="w-12 h-16 sm:w-14 sm:h-20 bg-red-600/90 rounded-t-lg transform rotate-6 shadow-lg" />
                          </>
                        ) : (
                          // American Heroes - Fewer vehicles (3 vehicles)
                          <>
                            <div className="w-16 h-20 sm:w-20 sm:h-24 bg-red-600/90 rounded-t-lg transform rotate-6 shadow-lg" />
                            <div className="w-16 h-20 sm:w-20 sm:h-24 bg-white/90 rounded-t-lg transform -rotate-3 shadow-lg" />
                            <div className="w-16 h-20 sm:w-20 sm:h-24 bg-blue-600/90 rounded-t-lg transform rotate-6 shadow-lg" />
                          </>
                        )}
                      </div>
                    </div>
                    
                    {/* Ground/road effect */}
                    <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-gray-900/50 via-gray-800/30 to-transparent" />
                    
                    {/* Sky gradient */}
                    <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-blue-200/20 to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
