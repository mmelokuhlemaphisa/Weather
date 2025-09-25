import React, { useState } from "react";

const API_KEY = "046e50f67e86c1a28c476fb2dd9cbb9d"; // replace with your OpenWeatherMap key

export default function WeatherSearch() {
  const [city, setCity] = useState("");
  const [temperature, setTemperature] = useState<number | null>(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!city) return;
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod === 200) {
        setTemperature(data.main.temp);
        setError("");
      } else {
        setTemperature(null);
        setError("City not found or API error");
      }
    } catch {
      setTemperature(null);
      setError("Network error");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "2rem auto",
        padding: "1.5rem",
        borderRadius: "12px",
        background: "#f5f7fa",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ marginBottom: "1rem", color: "#333" }}>🌦 Weather Application</h2>

      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          width: "70%",
          padding: "0.5rem",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginRight: "0.5rem",
        }}
      />
      <button
        onClick={handleSearch}
        style={{
          padding: "0.5rem 1rem",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#4a90e2",
          color: "white",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {temperature !== null && (
        <p style={{ marginTop: "1rem", fontSize: "1.2rem", color: "#2c3e50" }}>
          🌡 Temperature: <strong>{temperature}°C</strong>
        </p>
      )}

      {error && (
        <p style={{ marginTop: "1rem", color: "red", fontWeight: "bold" }}>
          {error}
        </p>
      )}
    </div>
  );
}
