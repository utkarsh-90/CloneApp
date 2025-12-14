import Hero from "@/components/Hero";
import VehicleCarousel from "@/components/VehicleCarousel";
import OffersSection from "@/components/OffersSection";
import FeaturesSection from "@/components/FeaturesSection";
import FindYourCharge from "@/components/FindYourCharge";
import EnergyCarousel from "@/components/EnergyCarousel";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen pb-20 sm:pb-24">
      <Hero />
      <VehicleCarousel />
      <OffersSection />
      <FeaturesSection />
      <FindYourCharge />
      <EnergyCarousel />
      <Footer />
    </main>
  );
}
