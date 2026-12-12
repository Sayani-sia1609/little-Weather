
import { useEffect, useState } from "react";
import "./App.css";
import WeatherCard from "./components/weathercard";
import SearchBar from "./components/searchbar";
import Forecast from "./components/Forecast";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recentSearches")) || [];
    } catch {
      return [];
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    if (!city) {
      setWeather(null);
      setLoading(false);
      return;
    }

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
       const response = await fetch(
           `${API_URL}/city/${encodeURIComponent(city)}`
         );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Could not find this city.");
        }

        setWeather(data);

        setRecentSearches((previous) => [
          city,
          ...previous.filter(
            (item) => item.toLowerCase() !== city.toLowerCase()
          ),
        ].slice(0, 5));
      } catch (err) {
        setWeather(null);
        setError(err.message || "Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  function handleSearch(newCity) {
    if (newCity.trim()) {
      setCity(newCity.trim());
    }
  }

  return (
    <div className={`app-container ${darkMode ? "dark-mode" : "light-mode"}`}>
      <div className="dashboard">

        <header className="app-header">
          <div>
            <h1>☁️ Little Weather</h1>
            <p>Your little window to the world.</p>
          </div>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode((previous) => !previous)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </header>

        <section className="welcome-banner">
          <h2>Find your weather mood ✨</h2>
          <p>Discover what's happening outside, wherever you are.</p>
        </section>

        <SearchBar
          onSearch={handleSearch}
          recentSearches={recentSearches}
        />

        {loading && (
          <p className="status-message">Checking the skies... ☁️</p>
        )}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {weather && !loading && (
          <>
            <WeatherCard
              city={weather.city}
              weather={weather.current_weather}
            />

            <section className="details-card">
              <div>
                <span>Feels like</span>
                <strong>{weather.current_weather.apparent_temperature}°C</strong>
              </div>

              <div>
                <span>Humidity</span>
                <strong>{weather.current_weather.relative_humidity_2m}%</strong>
              </div>

              <div>
                <span>Wind speed</span>
                <strong>{weather.current_weather.wind_speed_10m} km/h</strong>
              </div>
            </section>

            <Forecast forecast={weather.forecast} />
          </>
        )}

        {!weather && !loading && !error && (
          <div className="empty-state">
            <div>🌷</div>
            <h2>Where are we going today?</h2>
            <p>Search for a city to see its current weather and forecast.</p>
          </div>
        )}

        <footer className="app-footer">
          Made with ☁️ and a little love.
        </footer>

      </div>
    </div>
  );
}

export default App;
