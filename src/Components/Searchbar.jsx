// Components/Searchbar.jsx
import React from "react";

function Searchbar({ city, setCity, onSearch, unit, setUnit }) {
  return (
    <div className="top-bar">
      <input
        type="text"
        placeholder="Enter country name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <button onClick={onSearch}>Search</button>

      <div className="unit-toggle">
        <button
          className={unit === "metric" ? "active" : ""}
          onClick={() => setUnit("metric")}
        >
          °C
        </button>
        <button
          className={unit === "imperial" ? "active" : ""}
          onClick={() => setUnit("imperial")}
        >
          °F
        </button>
      </div>
    </div>
  );
}

export default Searchbar;