import { useState, useEffect, useCallback } from "react";

const BASE_URL = "https://api.openf1.org/v1";

interface UseOpenF1Options {
  endpoint: string;          // e.g. "/position"
  params?: Record<string, string | number>;
  pollingInterval?: number;  // ms, 0 = no polling
  enabled?: boolean;
}

export function useOpenF1<T>({
  endpoint,
  params = {},
  pollingInterval = 0,
  enabled = true,
}: UseOpenF1Options) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Build query string from params object
  const buildUrl = useCallback(() => {
    const query = new URLSearchParams(
      Object.entries(params).map(([k, v]) => [k, String(v)])
    ).toString();
    return `${BASE_URL}${endpoint}?${query}`;
  }, [endpoint, JSON.stringify(params)]);

  const fetchData = useCallback(async () => {
    if (!enabled) return;
    try {
      const res = await fetch(buildUrl());
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: T = await res.json();
      setData(json);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [buildUrl, enabled]);

  useEffect(() => {
    fetchData();
    if (!pollingInterval) return;

    const interval = setInterval(fetchData, pollingInterval);
    return () => clearInterval(interval); // cleanup on unmount
  }, [fetchData, pollingInterval]);

  return { data, loading, error, refetch: fetchData };
}