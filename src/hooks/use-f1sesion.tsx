// src/hooks/useF1Session.ts

import { useOpenF1 } from "./use-openf1";

// Driver info from the API
export interface F1Driver {
  driver_number: number;
  broadcast_name: string;
  name_acronym: string;
  team_name: string;
  team_colour: string;
  headshot_url: string;
}

// Position data
export interface F1Position {
  driver_number: number;
  position: number;
  date: string;
  session_key: number;
}

// Gap intervals
export interface F1Interval {
  driver_number: number;
  gap_to_leader: number | string | null;
  interval: number | string | null;
  date: string;
}

// Stint / tyre info
export interface F1Stint {
  driver_number: number;
  compound: "SOFT" | "MEDIUM" | "HARD" | "INTERMEDIATE" | "WET";
  tyre_age_at_start: number;
  lap_start: number;
  lap_end: number;
  stint_number: number;
}

export function useLatestDrivers() {
  return useOpenF1<F1Driver[]>({
    endpoint: "/drivers",
    params: { session_key: "latest" },
    pollingInterval: 0, // static per session, no need to re-fetch
  });
}

export function useLatestPositions() {
  return useOpenF1<F1Position[]>({
    endpoint: "/position",
    params: { session_key: "latest" },
    pollingInterval: 5000, // poll every 5s
  });
}

export function useLatestIntervals() {
  return useOpenF1<F1Interval[]>({
    endpoint: "/intervals",
    params: { session_key: "latest" },
    pollingInterval: 5000,
  });
}

export function useLatestStints() {
  return useOpenF1<F1Stint[]>({
    endpoint: "/stints",
    params: { session_key: "latest" },
    pollingInterval: 30000, // tyres no cambian tan seguido
  });
}