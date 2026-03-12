import { motion } from "framer-motion";
import { Zap, Leaf, Weight, Wind, Gauge, Rocket, Battery, Fuel } from "lucide-react";

const changes = [
  {
    icon: Weight,
    title: "Nimble Car Concept",
    desc: "Smaller and 30kg lighter cars for closer, more agile racing. Minimum weight drops to 768kg.",
  },
  {
    icon: Battery,
    title: "50% Electric Power",
    desc: "The new hybrid power unit delivers 50% of its power electrically — up from 30%. A massive leap in EV technology.",
  },
  {
    icon: Zap,
    title: "MGU-H Removed",
    desc: "The complex Motor Generator Unit – Heat is gone. Simpler, cheaper, and opens the door for new manufacturers.",
  },
  {
    icon: Wind,
    title: "Active Aerodynamics",
    desc: "Adjustable front and rear wings change shape depending on whether the car is cornering or on a straight.",
  },
  {
    icon: Rocket,
    title: "Overtake Mode",
    desc: "Replaces DRS. A combined aero + power boost activated when within 1 second of the car ahead.",
  },
  {
    icon: Gauge,
    title: "Boost Button",
    desc: "Drivers get a limited-use manual override boost — deploying extra electrical energy for attack or defense.",
  },
  {
    icon: Leaf,
    title: "Sustainable Fuels",
    desc: "100% sustainable fuel made from bio or synthetic sources. A key step toward F1's Net Zero 2030 goal.",
  },
  {
    icon: Fuel,
    title: "New Manufacturers",
    desc: "Audi and Cadillac join the grid. The simplified power unit attracted new OEMs to the sport.",
  },
];

export const WhatChanged2026 = () => {
  return (
    <section id="2026-rules" className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-primary mb-4 block">
            Regulation Revolution
          </span>
          <h2 className="section-heading">
            What Changed<br />
            <span className="text-gradient-red">in 2026</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
          {changes.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass-panel-hover p-6 group"
            >
              <div className="mb-5 p-3 bg-primary/10 rounded-xl w-fit group-hover:bg-primary/20 transition-colors duration-300">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
