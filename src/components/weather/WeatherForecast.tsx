import type { ForecastDay } from "../../types/weather";

type WeatherForecastProps = {
  days: ForecastDay[];
};

export function WeatherForecast({ days }: WeatherForecastProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4" aria-labelledby="forecast-title">
      <h2 id="forecast-title" className="text-lg font-semibold">
        Prognose (3 dage)
      </h2>
      <div className="mt-2 divide-y divide-slate-100">
        {days.map((d) => (
          <div key={d.date.toISOString()} className="flex justify-between gap-4 py-2 text-sm">
            <span className="text-slate-700">
              {d.date.toLocaleDateString("da-DK", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </span>
            <span className="text-right text-slate-900">
              {d.avg.toFixed(1)}°C (min {d.min.toFixed(0)} / max {d.max.toFixed(0)})
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}


