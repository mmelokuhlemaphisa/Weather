import React from "react";
import type { ForecastData } from "../types/Weather";

type Props = {
  forecast: ForecastData;
  view: "hourly" | "daily";
  unit: "metric" | "imperial";
};

export default function ForecastCard({ forecast, view, unit }: Props) {
  const displayHourly = view === "hourly";
  const data = displayHourly ? forecast.hourly.slice(0, 12) : forecast.daily;

  return (
    <div
      style={{
        display: "flex",
        overflowX: "auto",
        gap: "1rem",
        margin: "1rem 0",
      }}
    >
      {data.map((item) => {
        const date = new Date(item.dt * 1000);

        // ✅ Type-safe temp handling
        let temp: number;
        if (displayHourly) {
          temp = item.temp as number;
        } else {
          const dailyTemp = item.temp as {
            day: number;
            min: number;
            max: number;
          };
          temp = dailyTemp.day;
        }

        const desc = item.weather[0].description;
        const icon = item.weather[0].icon;

        return (
          <div
            key={item.dt}
            style={{
              minWidth: "100px",
              padding: "0.5rem",
              textAlign: "center",
              background: "#fff",
              borderRadius: "8px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <p style={{ fontSize: "0.9rem" }}>
              {displayHourly
                ? `${date.getHours()}:00`
                : date.toLocaleDateString(undefined, { weekday: "short" })}
            </p>
            <img
              src={`http://openweathermap.org/img/wn/${icon}.png`}
              alt={desc}
            />
            <p>
              {temp}°{unit === "metric" ? "C" : "F"}
            </p>
            <p style={{ fontSize: "0.8rem" }}>{desc}</p>
          </div>
        );
      })}
    </div>
  );
}
