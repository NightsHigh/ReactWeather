import { useOutletContext } from "react-router-dom";
import { WeatherHome } from "../WeatherHome";
import type { WeatherRouteContext } from "../WeatherLayout";

export function WeatherHomePage() {
  const { current } = useOutletContext<WeatherRouteContext>();
  return <WeatherHome current={current} />;
}


