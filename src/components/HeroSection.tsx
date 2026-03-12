import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
      
      {/* Red glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/[0.07] blur-[120px]" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          <div className="inline-block glass-panel px-5 py-2 mb-8">
            <span className="text-xs md:text-sm font-medium tracking-widest uppercase text-muted-foreground">
              Guide to the fastest sport on Earth
            </span>
          </div>

          <h1 className="section-heading mb-6">
            <span className="text-gradient-red">FORMULA 1</span>
            <br />
            <span className="text-foreground/90">THE BEGINNER'S</span>
            <br />
            <span className="text-foreground/60">GUIDE</span>
          </h1>

          <p className="section-sub mx-auto mb-12">
            Everything you need to know about the fastest sport on Earth — 
            from how the cars work to the revolutionary <span className="text-primary font-semibold">2026</span> regulations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#2026-rules"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-heading font-bold text-lg rounded-2xl glow-red hover:scale-[1.02] transition-transform duration-300"
            >
              Explore 2026 Rules
            </a>
            <a
              href="#teams"
              className="inline-flex items-center justify-center px-8 py-4 glass-panel-hover font-heading font-bold text-lg"
            >
              Meet the Teams
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#2026-rules">
            <ChevronDown className="h-6 w-6 text-muted-foreground animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
