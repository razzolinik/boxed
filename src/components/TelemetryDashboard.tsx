import { motion } from "framer-motion";
import { Activity, Gauge, Clock, Radio } from "lucide-react";

const widgets = [
  { title: "Speed", value: "327", unit: "km/h", icon: Gauge, trend: "↑ 12" },
  { title: "Sector", value: "24.8", unit: "sec", icon: Clock, trend: "↓ 0.2s" },
  { title: "Tire Age", value: "8", unit: "laps", icon: Activity, trend: "Soft" },
  { title: "Radio", value: "Box", unit: "now", icon: Radio, trend: "Active" },
];

const mockDrivers = [
  { pos: 1, name: "M. VERSTAPPEN", team: "RED BULL", time: "1:18.456", delta: "---" },
  { pos: 2, name: "L. NORRIS", team: "MCLAREN", time: "1:18.789", delta: "+0.333" },
  { pos: 3, name: "C. LECLERC", team: "FERRARI", time: "1:18.921", delta: "+0.465" },
  { pos: 4, name: "L. HAMILTON", team: "FERRARI", time: "1:19.102", delta: "+0.646" },
];

export const TelemetryDashboard = () => {
  return (
    <section id="telemetry" className="py-32 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.2)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.2)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 glass-panel px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
            <span className="text-xs font-medium text-primary uppercase tracking-widest">Coming Soon</span>
          </div>
          <h2 className="section-heading">
            Live<br />
            <span className="text-gradient-red">Telemetry</span>
          </h2>
          <p className="section-sub mt-4">
            Real-time race data dashboard — mock data shown. API integration in development.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 max-w-5xl mx-auto">
          {widgets.map((w, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-panel p-5"
            >
              <w.icon className="h-5 w-5 text-primary mb-3" />
              <div className="font-heading text-3xl font-bold">
                {w.value}
                <span className="text-base ml-1 text-muted-foreground">{w.unit}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{w.title}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-6 md:p-8 max-w-5xl mx-auto"
        >
          <h3 className="font-heading text-xl font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-6 bg-primary rounded-full" />
            Live Timing
          </h3>
          <div className="space-y-2">
            <div className="grid grid-cols-5 gap-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider pb-2 border-b border-border">
              <div>Pos</div>
              <div className="col-span-2">Driver</div>
              <div>Time</div>
              <div>Delta</div>
            </div>
            {mockDrivers.map((d, i) => (
              <div key={i} className="grid grid-cols-5 gap-4 glass-panel-hover p-4 items-center">
                <div className="font-heading text-xl font-bold text-primary">{d.pos}</div>
                <div className="col-span-2">
                  <div className="font-heading font-bold">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.team}</div>
                </div>
                <div className="font-mono text-sm font-semibold">{d.time}</div>
                <div className={`font-mono text-sm ${d.delta === "---" ? "text-muted-foreground" : "text-muted-foreground/70"}`}>
                  {d.delta}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
