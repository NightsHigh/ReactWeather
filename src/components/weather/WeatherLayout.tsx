import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { WeatherTabs } from "./WeatherTabs";
import type { ForecastDay, HourPoint, OpenMeteoForecastResponse } from "../../types/weather";

const API_URL = "https://api.open-meteo.com/v1/forecast";
const DEFAULT_LATITUDE = 52.13;
const DEFAULT_LONGITUDE = 13.41;
const FORECAST_DAYS = 3;

export type WeatherRouteContext = {
  data: OpenMeteoForecastResponse;
  current: HourPoint | undefined;
  forecast: ForecastDay[];
};

function toHourPoints(data: OpenMeteoForecastResponse): HourPoint[] {
  return data.hourly.time
    .map((t, i) => ({ time: new Date(t), temp: Number(data.hourly.temperature_2m[i]) }))
    .filter((h) => Number.isFinite(h.time.getTime()) && Number.isFinite(h.temp));
}

function toForecast(days: number, hours: HourPoint[]): ForecastDay[] {
  const tempsByDate: Record<string, number[]> = {};
  for (const h of hours) {
    const key = h.time.toISOString().slice(0, 10);
    (tempsByDate[key] ??= []).push(h.temp);
  }

  return Object.keys(tempsByDate)
    .sort()
    .slice(0, days)
    .map((key) => {
      const temps = tempsByDate[key] ?? [];
      if (temps.length === 0) return null;
      const min = Math.min(...temps);
      const max = Math.max(...temps);
      const avg = temps.reduce((sum, t) => sum + t, 0) / temps.length;
      return { date: new Date(key), min, max, avg };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);
}

export function WeatherLayout() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState<OpenMeteoForecastResponse | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const url = new URL(API_URL);
        url.search = new URLSearchParams({
          latitude: String(DEFAULT_LATITUDE),
          longitude: String(DEFAULT_LONGITUDE),
          hourly: "temperature_2m",
          forecast_days: String(FORECAST_DAYS),
          timezone: "auto",
        }).toString();

        const response = await fetch(url.toString());
        if (!response.ok) throw new Error(`Request failed (HTTP ${response.status})`);

        const json = (await response.json()) as OpenMeteoForecastResponse;
        if (!cancelled) setData(json);
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-md p-4">
        <header className="text-center">
          <h1 className="text-3xl font-semibold">Vejr app</h1>
        </header>
        <main className="mt-4 text-sm text-slate-600">Indlæser…</main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-md p-4">
        <header className="text-center">
          <h1 className="text-3xl font-semibold">Vejr app</h1>
        </header>
        <main className="mt-4 text-sm text-red-600">Kunne ikke hente vejrdata: {error}</main>
      </div>
    );
  }

  if (!data) return null;

  const hours = toHourPoints(data);
  const now = new Date();
  const foundIndex = hours.findIndex((h) => h.time >= now);
  const nowIndex = foundIndex === -1 ? 0 : foundIndex;

  const context: WeatherRouteContext = {
    data,
    current: hours[nowIndex],
    forecast: toForecast(FORECAST_DAYS, hours),
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-md p-4">
        <header className="text-center">
          <h1 className="text-3xl font-semibold">Vejr app</h1>
        </header>

        <WeatherTabs />

        <main className="flex flex-col gap-4">
          <Outlet context={context} />
        </main>
      </div>
    </div>
  );
}


