import { motion } from "framer-motion";

const teams = [
  { name: "McLaren", drivers: ["Lando Norris", "Oscar Piastri"], engine: "Mercedes", color: "#FF8000" },
  { name: "Ferrari", drivers: ["Charles Leclerc", "Lewis Hamilton"], engine: "Ferrari", color: "#E8002D" },
  { name: "Red Bull Racing", drivers: ["Max Verstappen", "Isack Hadjar"], engine: "Honda RBPT", color: "#3671C6" },
  { name: "Mercedes", drivers: ["George Russell", "Kimi Antonelli"], engine: "Mercedes", color: "#27F4D2" },
  { name: "Aston Martin", drivers: ["Fernando Alonso", "Lance Stroll"], engine: "Honda", color: "#229971" },
  { name: "Williams", drivers: ["Carlos Sainz", "Alexander Albon"], engine: "Mercedes", color: "#64C4FF" },
  { name: "Alpine", drivers: ["Pierre Gasly", "Franco Colapinto"], engine: "Renault", color: "#FF87BC" },
  { name: "Racing Bulls", drivers: ["Liam Lawson", "Arvid Lindblad"], engine: "Honda RBPT", color: "#6692FF" },
  { name: "Haas", drivers: ["Esteban Ocon", "Oliver Bearman"], engine: "Ferrari", color: "#B6BABD" },
  { name: "Audi", drivers: ["Nico Hülkenberg", "Gabriel Bortoleto"], engine: "Audi", color: "#00E701" },
  { name: "Cadillac", drivers: ["Sergio Pérez", "Valtteri Bottas"], engine: "Ferrari", color: "#C0A44D" },
];

export const TeamsDrivers = () => {
  return (
    <section id="teams" className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-primary mb-4 block">
            The Grid
          </span>
          <h2 className="section-heading">
            2026 Teams<br />
            <span className="text-gradient-red">& Drivers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-w-7xl mx-auto">
          {teams.map((team, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="glass-panel-hover overflow-hidden group"
            >
              {/* Team color bar */}
              <div className="h-1.5 w-full" style={{ backgroundColor: team.color }} />

              <div className="p-6">
                <h3 className="font-heading text-lg font-bold mb-1 group-hover:text-primary transition-colors">
                  {team.name}
                </h3>
                <span className="text-xs text-muted-foreground">{team.engine}</span>

                <div className="mt-5 space-y-3">
                  {team.drivers.map((driver, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-background"
                        style={{ backgroundColor: team.color }}
                      >
                        {driver.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium">{driver}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
