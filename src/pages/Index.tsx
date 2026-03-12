import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WhatChanged2026 } from "@/components/WhatChanged2026";
import { HowF1CarsWork } from "@/components/HowF1CarsWork";
import { RaceStrategy } from "@/components/RaceStrategy";
import { TeamsDrivers } from "@/components/TeamsDrivers";
import { QualifyingFormat } from "@/components/QualifyingFormat";
import { FutureOfF1 } from "@/components/FutureOfF1";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <WhatChanged2026 />
      <HowF1CarsWork />
      <RaceStrategy />
      <TeamsDrivers />
      <QualifyingFormat />
      <FutureOfF1 />
      <Footer />
    </div>
  );
};

export default Index;
