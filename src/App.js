import React, { useState, useEffect } from "react";
import Searchbar from "./Components/Searchbar";
import Weathercard from "./Components/Weathercard";
import { fetchDummyWeather } from "./Services/Weatherservices";
import "./App.css";

function App() {
  const [city, setCity] = useState("Ahmedabad"); // Default city name
  const [unit, setUnit] = useState("metric");
  const [currentWeather, setCurrentWeather] = useState(null);

  // 🔹 Load Ahmedabad by default when app starts
  useEffect(() => {
    const loadDefaultCity = async () => {
      try {
        const data = await fetchDummyWeather("Ahmedabad");
        setCurrentWeather(data);
      } catch (error) {
        console.log(error);
      }
    };

    loadDefaultCity();
  }, []);

  const handleSearch = async () => {
    if (!city) return;

    try {
      const formattedCity =
        city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();

      const data = await fetchDummyWeather(formattedCity);
      setCurrentWeather(data);
    } catch (error) {
      alert(error);
      setCurrentWeather(null);
    }
  };

  return (
    <div className="app">
      <Searchbar
        city={city}
        setCity={setCity}
        onSearch={handleSearch}
        unit={unit}
        setUnit={setUnit}
      />
      <Weathercard current={currentWeather} unit={unit} />
    </div>
  );
}

export default App;