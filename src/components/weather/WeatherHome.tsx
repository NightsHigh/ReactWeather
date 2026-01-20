import type { HourPoint } from "../../types/weather";

type WeatherHomeProps = {
  current: HourPoint | undefined;
};

export function WeatherHome({ current }: WeatherHomeProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4" aria-labelledby="now-title">
      <h2 id="now-title" className="text-lg font-semibold">
        Aktuelt vejr
      </h2>
      {current ? (
        <>
          <p className="mt-2 text-4xl font-bold">{current.temp.toFixed(1)}°C</p>
          <p className="mt-1 text-sm text-slate-600">
            Kl. {current.time.toLocaleTimeString("da-DK", { hour: "2-digit", minute: "2-digit" })}
          </p>
        </>
      ) : (
        <p className="mt-2 text-sm text-slate-600">Ingen data.</p>
      )}
    </section>
  );
}


