"use client";

const Footer = () => {
  const footerLinks = [
    "Privacy & Legal",
    "Vehicle Recalls",
    "Contact",
    "News",
    "Get Updates",
    "Locations",
    "Learn",
  ];

  return (
    <footer className="relative w-full bg-white py-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm text-gray-500">
          <span className="text-gray-500">Tesla © 2025</span>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {footerLinks.map((link, index) => (
              <a
                key={index}
                href="#"
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
