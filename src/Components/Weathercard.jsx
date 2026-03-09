import React from "react";

function Weathercard({ current, unit }) {
  if (!current) return null;

  return (
    <div className="weather-card">
      <div className="card-header">
        <h2>{current.name}</h2>
        <span className="time">
          {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>

      <div className="main-weather">
        <div>
          <h1>
            {Math.round(current.main.temp)}°{unit === "metric" ? "C" : "F"}
          </h1>
          <h3>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </h3>
        </div>
        <div className="weather-icon">
          <span role="img" aria-label="weather">
            {current.weather[0].main === "Clouds"
              ? "☁️"
              : current.weather[0].main === "Rain"
              ? "🌧️"
              : current.weather[0].main === "Clear"
              ? "☀️"
              : "🌤️"}
          </span>
          <p>{current.weather[0].description}</p>
        </div>
      </div>
    </div>
    
  );
}

export default Weathercard;