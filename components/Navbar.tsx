"use client";

import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navLinks = [
    { name: "Vehicles", href: "#" },
    { name: "Energy", href: "#" },
    { name: "Charging", href: "#" },
    { name: "Discover", href: "#" },
    { name: "Shop", href: "#" },
  ];

  const dropdownContent: Record<string, string[]> = {
    Vehicles: [
      "Model S",
      "Model 3",
      "Model Y",
      "Model X",
      "Cybertruck",
      "Inventory",
      "Full Self-Driving",
      "Current Offers",
      "Demo Drive",
      "Trade-in",
    ],
    Energy: [
      "Solar Panels",
      "Solar Roof",
      "Powerwall",
      "Megapack",
      "Schedule a Consultation",
      "Why Solar",
      "Incentives",
      "Support",
    ],
    Charging: [
      "Charging",
      "Home Charging",
      "Supercharging",
      "Wall Connector for Business",
      "Supercharger for Business",
      "Help Me Charge",
      "Charging Calculator",
    ],
    Discover: [
      "Demo Drive",
      "Insurance",
      "Current Offers",
      "Learn",
      "Video Guides",
      "Customer Stories",
      "Events",
      "Safety",
      "Find Us",
      "About",
      "Careers",
    ],
    Shop: [
      "Charging",
      "Vehicle Accessories",
      "Apparel",
      "Lifestyle",
    ],
  };

  const handleMouseEnter = (name: string) => {
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    // Don't close immediately - let user interact with dropdown
  };

  const handleClick = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-16">
          {/* Left: Tesla Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-black text-xl font-normal tracking-wider">
              TESLA
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden md:flex items-center space-x-6 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => handleMouseEnter(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => handleClick(link.name)}
                  className={`text-black text-sm font-medium transition-all whitespace-nowrap py-2 px-3 rounded ${
                    activeDropdown === link.name
                      ? "bg-gray-100"
                      : "hover:opacity-70"
                  }`}
                >
                  {link.name}
                </button>

                {/* Simple Dropdown Menu */}
                {activeDropdown === link.name && (
                  <div
                    className="absolute top-full left-1/2 transform -translate-x-1/2 pt-2 w-64 z-50"
                    onMouseEnter={() => handleMouseEnter(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <div className="bg-white shadow-lg border border-gray-200 rounded-lg py-4">
                      <div className="flex flex-col">
                        {dropdownContent[link.name]?.map((item, idx) => (
                          <a
                            key={idx}
                            href="#"
                            className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                          >
                            {item}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right: Icons */}
          <div className="flex items-center space-x-5">
            <button
              aria-label="Support"
              className="text-black hover:opacity-70 transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </button>

            <button
              aria-label="Language"
              className="text-black hover:opacity-70 transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </button>

            <button
              aria-label="Account"
              className="text-black hover:opacity-70 transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </button>

            {/* Mobile Menu Button */}
            <button
              aria-label="Menu"
              className="md:hidden text-black hover:opacity-70 transition-opacity"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-black text-sm font-medium hover:opacity-70 transition-opacity"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
