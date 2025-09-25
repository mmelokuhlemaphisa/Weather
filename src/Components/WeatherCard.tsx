import React from "react";
import type { WeatherData } from "../App";

type Props = {
  weather: WeatherData;
  unit: "metric" | "imperial";
};

export default function WeatherCard({ weather, unit }: Props) {
  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "1rem auto",
        padding: "1rem",
        borderRadius: "12px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h2>{weather.city}</h2>
      <p style={{ fontSize: "1.5rem", margin: "0.5rem 0" }}>
        🌡 {weather.temp}°{unit === "metric" ? "C" : "F"}
      </p>
      <p>💧 Humidity: {weather.humidity}%</p>
      <p>
        💨 Wind: {weather.wind} {unit === "metric" ? "m/s" : "mph"}
      </p>
      <p>🌥 {weather.description}</p>
    </div>
  );
}
