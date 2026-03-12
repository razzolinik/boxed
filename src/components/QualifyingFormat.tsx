import { motion } from "framer-motion";

const stages = [
  {
    stage: "Q1",
    duration: "18 minutes",
    drivers: "All 22 drivers",
    eliminated: "Bottom 5 eliminated",
    desc: "All drivers compete. The five slowest are eliminated and start the race from positions 18–22.",
  },
  {
    stage: "Q2",
    duration: "15 minutes",
    drivers: "Top 17 drivers",
    eliminated: "Bottom 5 eliminated",
    desc: "The remaining 17 drivers compete. The five slowest are eliminated and start from positions 13–17.",
  },
  {
    stage: "Q3",
    duration: "12 minutes",
    drivers: "Top 12 drivers",
    eliminated: "None — pole position decided",
    desc: "The top 12 fight for pole position. The fastest driver starts the race from P1 on the grid.",
  },
];

export const QualifyingFormat = () => {
  return (
    <section id="qualifying" className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-primary mb-4 block">
            Saturday Drama
          </span>
          <h2 className="section-heading">
            Qualifying<br />
            <span className="text-gradient-red">Format</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {stages.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-panel-hover p-8 group relative overflow-hidden"
            >
              {/* Stage number background */}
              <div className="absolute -right-4 -top-4 font-heading text-[120px] font-bold text-primary/[0.04] leading-none select-none">
                {s.stage}
              </div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="font-heading text-2xl font-bold text-primary">{s.stage}</span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="font-heading text-xl font-bold mb-2">{s.duration}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{s.desc}</p>

                  <div className="flex flex-wrap gap-3">
                    <span className="glass-panel px-3 py-1 text-xs font-medium">{s.drivers}</span>
                    <span className="glass-panel px-3 py-1 text-xs font-medium text-primary">{s.eliminated}</span>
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
