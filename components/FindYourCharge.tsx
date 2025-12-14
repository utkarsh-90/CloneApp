"use client";

const FindYourCharge = () => {
  return (
    <section className="relative w-full bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Find Your Charge
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
            View the network of Tesla Superchargers and Destination Chargers available near you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-3 bg-gray-900 text-white font-medium rounded hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg">
              View Network
            </button>
            <button className="px-8 py-3 bg-gray-100 text-gray-900 font-medium rounded hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 border border-gray-200">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FindYourCharge;
