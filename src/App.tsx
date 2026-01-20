import { BrowserRouter, Route, Routes } from "react-router-dom";
import { WeatherLayout } from "./components/weather/WeatherLayout";
import { WeatherAboutPage } from "./components/weather/pages/WeatherAboutPage";
import { WeatherForecastPage } from "./components/weather/pages/WeatherForecastPage";
import { WeatherHomePage } from "./components/weather/pages/WeatherHomePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WeatherLayout />}>
          <Route index element={<WeatherHomePage />} />
          <Route path="forecast" element={<WeatherForecastPage />} />
          <Route path="about" element={<WeatherAboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;