// src/components/TelemetryDashboard.tsx (reemplaza el archivo actual)

import { motion } from "framer-motion";
import { Activity, Gauge, Clock, Radio } from "lucide-react";
import {
  useLatestDrivers,
  useLatestPositions,
  useLatestIntervals,
  useLatestStints,
  type F1Driver,
  type F1Position,
  type F1Interval,
  type F1Stint,
} from "@/hooks/use-f1sesion";

// Merge position + interval + driver + stint into one row
function buildTimingRows(
  drivers: F1Driver[],
  positions: F1Position[],
  intervals: F1Interval[],
  stints: F1Stint[]
) {
  // Keep only the latest position per driver
  const latestPositions = positions.reduce<Record<number, F1Position>>(
    (acc, p) => {
      if (!acc[p.driver_number] || p.date > acc[p.driver_number].date) {
        acc[p.driver_number] = p;
      }
      return acc;
    },
    {}
  );

  // Latest interval per driver
  const latestIntervals = intervals.reduce<Record<number, F1Interval>>(
    (acc, i) => {
      if (!acc[i.driver_number] || i.date > acc[i.driver_number].date) {
        acc[i.driver_number] = i;
      }
      return acc;
    },
    {}
  );

  // Latest stint per driver (highest stint_number)
  const latestStints = stints.reduce<Record<number, F1Stint>>((acc, s) => {
    if (
      !acc[s.driver_number] ||
      s.stint_number > acc[s.driver_number].stint_number
    ) {
      acc[s.driver_number] = s;
    }
    return acc;
  }, {});

  // Build rows sorted by position
  return drivers
    .map((driver) => ({
      driver,
      position: latestPositions[driver.driver_number],
      interval: latestIntervals[driver.driver_number],
      stint: latestStints[driver.driver_number],
    }))
    .filter((row) => row.position) // only drivers with known position
    .sort((a, b) => (a.position?.position ?? 99) - (b.position?.position ?? 99));
}

// Format gap display
function formatGap(value: number | string | null): string {
  if (value === null) return "---";
  if (typeof value === "string") return value; // "+1 LAP"
  return `+${value.toFixed(3)}s`;
}

// Tyre compound color
const COMPOUND_COLORS: Record<string, string> = {
  SOFT: "text-red-400",
  MEDIUM: "text-yellow-400",
  HARD: "text-white/70",
  INTERMEDIATE: "text-green-400",
  WET: "text-blue-400",
};

export const TelemetryDashboard = () => {
  const { data: drivers, loading: driversLoading } = useLatestDrivers();
  const { data: positions, loading: posLoading, error } = useLatestPositions();
  const { data: intervals } = useLatestIntervals();
  const { data: stints } = useLatestStints();

  const isLoading = driversLoading || posLoading;

  const timingRows =
    drivers && positions && intervals && stints
      ? buildTimingRows(drivers, positions, intervals, stints)
      : [];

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
            {/* Green dot = live data available, gray = no session */}
            <div
              className={`w-2 h-2 rounded-full ${
                timingRows.length > 0
                  ? "bg-green-400 animate-pulse"
                  : "bg-muted-foreground"
              }`}
            />
            <span className="text-xs font-medium text-primary uppercase tracking-widest">
              {timingRows.length > 0 ? "Live Data" : "No Active Session"}
            </span>
          </div>
          <h2 className="section-heading">
            Live
            <br />
            <span className="text-gradient-red">Telemetry</span>
          </h2>
          <p className="section-sub mt-4">
            Data sourced from{" "}
            <a
              href="https://openf1.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              OpenF1
            </a>
            . Updates every 5 seconds during active sessions.
          </p>
        </motion.div>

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

          {/* Error state */}
          {error && (
            <p className="text-sm text-red-400 mb-4">
              Error fetching data: {error}
            </p>
          )}

          {/* Loading skeleton */}
          {isLoading && (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-14 glass-panel animate-pulse rounded-xl"
                />
              ))}
            </div>
          )}

          {/* No session fallback */}
          {!isLoading && timingRows.length === 0 && (
            <p className="text-muted-foreground text-sm text-center py-8">
              No active session found. Data will appear during a race weekend.
            </p>
          )}

          {/* Timing table */}
          {!isLoading && timingRows.length > 0 && (
            <div className="space-y-2">
              {/* Header */}
              <div className="grid grid-cols-6 gap-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider pb-2 border-b border-border">
                <div>Pos</div>
                <div className="col-span-2">Driver</div>
                <div>Gap</div>
                <div>Interval</div>
                <div>Tyre</div>
              </div>

              {/* Rows */}
              {timingRows.map(({ driver, position, interval, stint }) => (
                <div
                  key={driver.driver_number}
                  className="grid grid-cols-6 gap-4 glass-panel-hover p-4 items-center"
                >
                  {/* Position */}
                  <div className="font-heading text-xl font-bold text-primary">
                    {position.position}
                  </div>

                  {/* Driver */}
                  <div className="col-span-2">
                    <div className="font-heading font-bold">
                      {driver.broadcast_name}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: `#${driver.team_colour}` }}
                    >
                      {driver.team_name}
                    </div>
                  </div>

                  {/* Gap to leader */}
                  <div className="font-mono text-sm text-muted-foreground">
                    {formatGap(interval?.gap_to_leader ?? null)}
                  </div>

                  {/* Interval to car ahead */}
                  <div className="font-mono text-sm text-muted-foreground/70">
                    {formatGap(interval?.interval ?? null)}
                  </div>

                  {/* Tyre compound */}
                  <div
                    className={`text-xs font-semibold ${
                      COMPOUND_COLORS[stint?.compound ?? ""] ?? "text-muted-foreground"
                    }`}
                  >
                    {stint ? `${stint.compound} (${stint.tyre_age_at_start}L)` : "---"}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};