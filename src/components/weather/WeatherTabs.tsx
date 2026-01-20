import { NavLink } from "react-router-dom";

export function WeatherTabs() {
  const tabClassName = ({ isActive }: { isActive: boolean }) =>
    [
      "flex-1 rounded-full border px-3 py-2 text-sm transition text-center",
      isActive
        ? "bg-slate-900 text-white border-slate-900"
        : "bg-white text-slate-900 border-slate-200 hover:bg-slate-50",
    ].join(" ");

  return (
    <nav className="flex gap-2 my-4" aria-label="Sider">
      <NavLink to="/" end className={tabClassName}>
        Hovedside
      </NavLink>
      <NavLink to="/forecast" className={tabClassName}>
        Prognose
      </NavLink>
      <NavLink to="/about" className={tabClassName}>
        Om
      </NavLink>
    </nav>
  );
}


