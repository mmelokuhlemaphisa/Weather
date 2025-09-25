
import React, { useEffect, useState } from "react";
import WeatherCard from "./Components/WeatherCard";
import SettingsPanel from "./Components/SettingsPanel";
import type { ForecastData } from "./types/Weather";
import ForecastCard from "./Components/ForecastCard";

const API_KEY = "046e50f67e86c1a28c476fb2dd9cbb9d";

export type WeatherData = {
  city: string;
  temp: number;
  humidity: number;
  wind: number;
  description: string;
};

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [savedLocations, setSavedLocations] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [view, setView] = useState<"hourly" | "daily">("daily");

  // Load saved locations
  useEffect(() => {
    const saved = localStorage.getItem("locations");
    const savedTheme = localStorage.getItem("theme") as "light" | "dark";
    const savedUnit = localStorage.getItem("unit") as "metric" | "imperial";

    if (saved) setSavedLocations(JSON.parse(saved));
    if (savedTheme) setTheme(savedTheme);
    if (savedUnit) setUnit(savedUnit);

    // Get user location
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      },
      () => console.log("Location permission denied")
    );
  }, []);
const fetchWeatherByCoords = async (lat: number, lon: number) => {
  try {
    // 1️⃣ Fetch current weather
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`
    );
    const data = await res.json();
    if (data.cod === 200) {
      setWeather({
        city: data.name,
        temp: data.main.temp,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        description: data.weather[0].description,
      });

      // 2️⃣ Fetch forecast (hourly + daily)
      fetchForecast(lat, lon); // call the forecast function
    } else {
      setError("City not found or API error");
    }
  } catch {
    setError("Network error");
  }
};


  const fetchForecast = async (lat: number, lon: number) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,alerts&appid=${API_KEY}&units=${unit}`
      );
      const data = await res.json();
      setForecast({
        hourly: data.hourly,
        daily: data.daily,
      });
    } catch {
      console.log("Forecast network error");
    }
  };

  const fetchWeather = async (cityName: string) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=${unit}`
      );
      const data = await res.json();
      if (data.cod === 200) {
        const newWeather: WeatherData = {
          city: data.name,
          temp: data.main.temp,
          humidity: data.main.humidity,
          wind: data.wind.speed,
          description: data.weather[0].description,
        };
        setWeather(newWeather);
        if (!savedLocations.includes(cityName)) {
          const updatedLocations = [...savedLocations, cityName];
          setSavedLocations(updatedLocations);
          localStorage.setItem("locations", JSON.stringify(updatedLocations));
        }
        setError("");
      } else {
        setWeather(null);
        setError("City not found or API error");
      }
    } catch {
      setWeather(null);
      setError("Network error");
    }
  };

  const handleUnitToggle = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);
    localStorage.setItem("unit", newUnit);
    if (weather) fetchWeather(weather.city);
  };

  const handleThemeToggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
 
  <div
    style={{
      minHeight: "100vh",
      background: theme === "light" ? "#f5f7fa" : "#1e1e2f",
      color: theme === "light" ? "#333" : "#f5f5f5",
      fontFamily: "Arial, sans-serif",
      padding: "2rem",
      transition: "all 0.3s ease",
    }}
  >
    <h1 style={{ textAlign: "center" }}>🌦 Weather Application</h1>

    <div style={{ textAlign: "center", margin: "1rem 0" }}>
      <input
        type="text"
        value={city}
        placeholder="Search city..."
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "0.5rem",
          borderRadius: "6px",
          marginRight: "0.5rem",
        }}
      />
      <button
        onClick={() => fetchWeather(city)}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: "6px",
          backgroundColor: "#4a90e2",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Search
      </button>
    </div>

    {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

    {/* Current Weather */}
    {weather && <WeatherCard weather={weather} unit={unit} />}

    {/* Forecast (Hourly / Daily) */}
    {forecast && (
      <div style={{ textAlign: "center", background:"blue"}}>
        <button onClick={() => setView("hourly")} style={{ margin: "0.5rem" }}>Hourly</button>
        <button onClick={() => setView("daily")} style={{ margin: "0.5rem" }}>Daily</button>
        <ForecastCard forecast={forecast} view={view} unit={unit} />
      </div>
    )}

    {/* Settings Panel */}
    <SettingsPanel
      theme={theme}
      onThemeToggle={handleThemeToggle}
      unit={unit}
      onUnitToggle={handleUnitToggle}
      savedLocations={savedLocations}
      onSelectLocation={(loc) => fetchWeather(loc)}
    />
  </div>
);
}

