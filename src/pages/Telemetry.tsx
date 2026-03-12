import { Navbar } from "@/components/Navbar";
import { TelemetryDashboard } from "@/components/TelemetryDashboard";
import { Footer } from "@/components/Footer";

const Telemetry = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-16">
        <TelemetryDashboard />
      </div>
      <Footer />
    </div>
  );
};

export default Telemetry;
