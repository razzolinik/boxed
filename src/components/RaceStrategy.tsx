import { motion } from "framer-motion";
import { Circle, Battery, Swords, Timer } from "lucide-react";

const strategies = [
  {
    icon: Circle,
    title: "Tire Strategy",
    desc: "Teams choose between Soft (fast but short-lived), Medium (balanced), and Hard (durable but slower) compounds. Most races require at least one pit stop to change tires.",
    color: "text-red-400",
    compounds: ["Soft", "Medium", "Hard"],
  },
  {
    icon: Battery,
    title: "Energy Management",
    desc: "Drivers must manage battery deployment across each lap. Using too much energy early means no boost for overtaking later. The 2026 cars make this even more critical with 50% electric power.",
    color: "text-green-400",
  },
  {
    icon: Swords,
    title: "Overtake Opportunities",
    desc: "In 2026, the new Overtake Mode replaces DRS. Drivers within 1 second of the car ahead can activate combined aero + power boost. Strategic timing is key.",
    color: "text-blue-400",
  },
  {
    icon: Timer,
    title: "Race Pace vs Qualifying",
    desc: "Qualifying is about one perfect lap. Race pace is about consistency over 50+ laps while managing tires, fuel, and energy. A car fast in qualifying may struggle in the race.",
    color: "text-yellow-400",
  },
];

export const RaceStrategy = () => {
  return (
    <section id="strategy" className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-primary mb-4 block">
            Beyond Speed
          </span>
          <h2 className="section-heading">
            Race<br />
            <span className="text-gradient-red">Strategy</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {strategies.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel-hover p-8 group"
            >
              <div className="flex items-start gap-5">
                <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.desc}</p>
                  {item.compounds && (
                    <div className="flex gap-2">
                      {item.compounds.map((c) => (
                        <span
                          key={c}
                          className={`glass-panel px-3 py-1 text-xs font-semibold ${
                            c === "Soft" ? "text-red-400" : c === "Medium" ? "text-yellow-400" : "text-white/70"
                          }`}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
