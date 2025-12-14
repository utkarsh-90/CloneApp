"use client";

interface FeatureCard {
  title: string;
  buttons: {
    primary: string;
    secondary?: string;
  };
  backgroundGradient: string;
  overlayGradient: string;
  icon?: string;
}

const featureCards: FeatureCard[] = [
  {
    title: "Full Self-Driving (Supervised)",
    buttons: {
      primary: "Demo Drive",
      secondary: "View Report",
    },
    backgroundGradient: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)",
    overlayGradient: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)",
  },
  {
    title: "Features That Come Standard",
    buttons: {
      primary: "Discover",
    },
    backgroundGradient: "linear-gradient(135deg, #dc2626 0%, #ef4444 50%, #f87171 100%)",
    overlayGradient: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 100%)",
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative w-full bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featureCards.map((card, index) => (
            <div
              key={index}
              className="relative rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              {/* Background */}
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{
                  background: card.backgroundGradient,
                }}
              >
                {/* Overlay for text readability */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: card.overlayGradient,
                  }}
                />

                {/* Content specific to each card */}
                {index === 0 ? (
                  // Full Self-Driving - Interior car view simulation
                  <>
                    {/* Simulated car interior */}
                    <div className="absolute inset-0">
                      {/* Windshield view - sky/beach scene */}
                      <div className="absolute top-0 left-0 right-0 h-3/5 bg-gradient-to-b from-blue-400/40 via-blue-300/30 to-blue-200/20" />
                      
                      {/* Beach/sand area */}
                      <div className="absolute top-2/5 left-0 right-0 h-1/5 bg-gradient-to-b from-yellow-200/30 to-yellow-100/20" />
                      
                      {/* Dashboard */}
                      <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-gray-900/80 via-gray-800/60 to-transparent">
                        {/* Steering wheel */}
                        <div className="absolute left-6 sm:left-8 bottom-12 sm:bottom-16 w-14 h-14 sm:w-16 sm:h-16 rounded-full border-3 sm:border-4 border-white/40 shadow-lg" />
                        
                        {/* Center screen */}
                        <div className="absolute left-1/2 -translate-x-1/2 bottom-16 sm:bottom-20 w-40 sm:w-48 h-24 sm:h-32 bg-gray-900/90 rounded-lg border border-white/30 shadow-xl">
                          {/* Map/navigation display */}
                          <div className="absolute inset-1.5 sm:inset-2 bg-blue-900/50 rounded">
                            {/* Route line */}
                            <div className="absolute top-3 left-3 w-2 h-2 bg-blue-400 rounded-full" />
                            <div className="absolute top-6 left-6 w-12 h-0.5 bg-blue-400/70" />
                            <div className="absolute top-9 left-10 w-8 h-0.5 bg-blue-400/70" />
                            <div className="absolute top-12 left-14 w-10 h-0.5 bg-blue-400/70" />
                          </div>
                        </div>
                      </div>
                      
                      {/* Video play button overlay */}
                      <div className="absolute top-3 sm:top-4 right-3 sm:right-4 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded flex items-center justify-center shadow-xl z-20">
                        <div className="flex gap-0.5 sm:gap-1">
                          <div className="w-0.5 sm:w-1 h-3 sm:h-4 bg-gray-800 rounded" />
                          <div className="w-0.5 sm:w-1 h-3 sm:h-4 bg-gray-800 rounded" />
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  // Features That Come Standard - Car with frunk open
                  <>
                    {/* Simulated car scene */}
                    <div className="absolute inset-0 flex items-end justify-center">
                      {/* Sky/background */}
                      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-blue-300/40 via-blue-200/30 to-white/20" />
                      
                      {/* Ground */}
                      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-gray-400/50 via-gray-300/40 to-transparent" />
                      
                      {/* Car silhouette */}
                      <div className="relative bottom-4 sm:bottom-8 w-56 sm:w-64 h-36 sm:h-40">
                        {/* Car body */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 sm:w-56 h-28 sm:h-32 bg-red-600 rounded-t-xl shadow-2xl" />
                        
                        {/* Open frunk */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 sm:w-48 h-12 sm:h-16 bg-red-700 rounded-t-xl transform -translate-y-6 sm:-translate-y-8 rotate-3 shadow-xl" />
                        
                        {/* Person silhouette */}
                        <div className="absolute top-6 sm:top-8 right-4 sm:right-8 w-6 h-12 sm:w-8 sm:h-16">
                          <div className="w-6 h-10 sm:w-8 sm:h-12 bg-white/90 rounded-t-full shadow-lg" />
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 sm:w-6 sm:h-6 bg-white/90 rounded-full shadow-lg" />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Text and Buttons Overlay */}
              <div className="relative z-10 h-full min-h-[400px] sm:min-h-[450px] flex flex-col justify-end p-6 sm:p-8 lg:p-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 drop-shadow-lg">
                  {card.title}
                </h2>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="px-6 sm:px-8 py-3 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                    {card.buttons.primary}
                  </button>
                  {card.buttons.secondary && (
                    <button className="px-6 sm:px-8 py-3 bg-white/10 backdrop-blur-sm text-white font-medium rounded border-2 border-white/40 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 shadow-lg">
                      {card.buttons.secondary}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
