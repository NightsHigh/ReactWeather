export function WeatherAbout() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4" aria-labelledby="about-title">
      <h2 id="about-title" className="text-lg font-semibold">
        Om
      </h2>
      <p className="mt-2 text-sm text-slate-700">Denne app bruger:</p>
      <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
        <li>React + TypeScript</li>
        <li>Vite</li>
        <li>Open‑Meteo API</li>
        <li>Tailwind CSS</li>
      </ul>

      <p className="mt-4 text-sm text-slate-700">links</p>
      <ul className="mt-2 list-disc pl-5 text-sm">
        <li>
          <a className="text-blue-600 hover:underline" href="https://open-meteo.com/" target="_blank" rel="noreferrer">
            Open‑Meteo
          </a>
        </li>
        <li>
          <a className="text-blue-600 hover:underline" href="https://react.dev/" target="_blank" rel="noreferrer">
            React docs
          </a>
        </li>
        <li>
          <a className="text-blue-600 hover:underline" href="https://vitejs.dev/" target="_blank" rel="noreferrer">
            Vite docs
          </a>
        </li>
        <li>
          <a className="text-blue-600 hover:underline" href="https://tailwindcss.com/" target="_blank" rel="noreferrer">
            Tailwind CSS
          </a>
        </li>
      </ul>
    </section>
  );
}


