import { motion } from "framer-motion";
import { Leaf, Target, Cpu } from "lucide-react";

const pillars = [
  {
    icon: Leaf,
    title: "Net Zero by 2030",
    desc: "F1 aims to achieve net-zero carbon emissions across the entire sport by 2030, including logistics, factories, and race operations.",
  },
  {
    icon: Target,
    title: "Sustainable Fuels",
    desc: "100% sustainable fuels in 2026 cars. This technology will transfer directly to road cars, helping decarbonize transport worldwide.",
  },
  {
    icon: Cpu,
    title: "Technological Innovation",
    desc: "F1 remains the ultimate R&D lab. Active aero, advanced batteries, and AI-driven strategy are pushing the boundaries of automotive technology.",
  },
];

export const FutureOfF1 = () => {
  return (
    <section id="future" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-primary mb-4 block">
            Looking Ahead
          </span>
          <h2 className="section-heading">
            The Future<br />
            <span className="text-gradient-red">of F1</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel-hover p-8 group text-center"
            >
              <div className="mx-auto mb-6 p-4 bg-primary/10 rounded-2xl w-fit group-hover:bg-primary/20 transition-colors">
                <p.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
