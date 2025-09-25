import React from "react";

type Props = {
  theme: "light" | "dark";
  onThemeToggle: () => void;
  unit: "metric" | "imperial";
  onUnitToggle: () => void;
  savedLocations: string[];
  onSelectLocation: (city: string) => void;
};

export default function SettingsPanel({
  theme,
  onThemeToggle,
  unit,
  onUnitToggle,
  savedLocations,
  onSelectLocation,
}: Props) {
  return (
    <div
      style={{ maxWidth: "400px", margin: "2rem auto", textAlign: "center" }}
    >
      <button
        onClick={onThemeToggle}
        style={{
          marginRight: "0.5rem",
          padding: "0.5rem 1rem",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Toggle {theme === "light" ? "Dark" : "Light"} Theme
      </button>
      <button
        onClick={onUnitToggle}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Toggle {unit === "metric" ? "Fahrenheit" : "Celsius"}
      </button>

      {savedLocations.length > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <h3>Saved Locations</h3>
          {savedLocations.map((loc) => (
            <button
              key={loc}
              onClick={() => onSelectLocation(loc)}
              style={{
                display: "block",
                margin: "0.3rem auto",
                padding: "0.3rem 0.5rem",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              {loc}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
