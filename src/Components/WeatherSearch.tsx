import React, { useState } from "react";

interface WeatherSearchProps {
  onWeatherFetched: (data: any, city: string, error: string) => void;
  unit: "metric" | "imperial";
}

const API_KEY = "046e50f67e86c1a28c476fb2dd9cbb9d"; // your OpenWeatherMap key

const WeatherSearch: React.FC<WeatherSearchProps> = ({
  onWeatherFetched,
  unit,
}) => {
  const [city, setCity] = useState("");

  const handleSearch = async () => {
    if (!city) return;
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`
      );
      const data = await res.json();
      if (data.cod === 200) {
        onWeatherFetched(data, city, "");
      } else {
        onWeatherFetched(null, city, "City not found or API error");
      }
    } catch {
      onWeatherFetched(null, city, "Network error");
    }
  };

  return (
    <div className="header-form">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
};

export default WeatherSearch;
