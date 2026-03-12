import { motion } from "framer-motion";
import { Cog, Zap, Wind, RotateCcw } from "lucide-react";

const systems = [
  {
    icon: Cog,
    title: "Hybrid Power Unit",
    desc: "A turbocharged 1.6L V6 internal combustion engine paired with an electric Motor Generator Unit – Kinetic (MGU-K). Together they produce around 1000bhp.",
    detail: "The ICE handles sustained power while the MGU-K recovers braking energy and deploys it as electrical boost.",
  },
  {
    icon: Wind,
    title: "Aerodynamics",
    desc: "In 2026, cars feature active aero elements. Wings adjust between Corner Mode (high downforce) and Straight Mode (low drag) for optimal performance.",
    detail: "This replaces DRS with a more sophisticated system that changes the entire car's aero profile.",
  },
  {
    icon: Zap,
    title: "Energy Recovery",
    desc: "The MGU-K captures kinetic energy during braking and stores it in a battery. This energy is deployed for acceleration and overtaking.",
    detail: "The 2026 battery is significantly larger, storing 350kJ vs 150kJ previously — enabling the 50% electric power split.",
  },
  {
    icon: RotateCcw,
    title: "Corner vs Straight Mode",
    desc: "Active aerodynamics allow the car to switch between two configurations: high downforce for corners and low drag for straights.",
    detail: "In Overtake Mode, the trailing car gets maximum low-drag configuration plus a power boost from the battery.",
  },
];

export const HowF1CarsWork = () => {
  return (
    <section id="how-cars-work" className="py-32 relative">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/[0.04] rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-primary mb-4 block">
            Engineering Marvel
          </span>
          <h2 className="section-heading">
            How F1 Cars<br />
            <span className="text-gradient-red">Work</span>
          </h2>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-6">
          {systems.map((sys, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-panel-hover p-8 md:p-10 group"
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                <div className="flex-shrink-0">
                  <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors duration-300">
                    <sys.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                    {sys.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{sys.desc}</p>
                  <div className="glass-panel p-4 text-sm text-muted-foreground/80 leading-relaxed">
                    <span className="text-primary font-semibold text-xs uppercase tracking-wider">Technical Detail</span>
                    <p className="mt-2">{sys.detail}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
