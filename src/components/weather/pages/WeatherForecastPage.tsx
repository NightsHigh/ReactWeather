import { useOutletContext } from "react-router-dom";
import { WeatherForecast } from "../WeatherForecast";
import type { WeatherRouteContext } from "../WeatherLayout";

export function WeatherForecastPage() {
  const { forecast } = useOutletContext<WeatherRouteContext>();
  return <WeatherForecast days={forecast} />;
}


