
import { useState } from "react";

function SearchBar({ onSearch, recentSearches = [] }) {
  const [searchCity, setSearchCity] = useState("");

  const popularCities = [
    "Kolkata",
    "Delhi",
    "Mumbai",
    "Bengaluru",
    "London",
    "Tokyo",
    "New York",
    "Paris",
  ];

  const filteredCities = searchCity.trim()
    ? popularCities.filter((city) =>
        city.toLowerCase().startsWith(searchCity.trim().toLowerCase())
      )
    : [];

  function handleSubmit(e) {
    e.preventDefault();

    const city = searchCity.trim();

    if (city) {
      onSearch(city);
      setSearchCity("");
    }
  }

  return (
    <div className="search-wrapper">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          placeholder="Search for a city..."
          autoComplete="off"
        />

        <button type="submit">Search</button>
      </form>

      {filteredCities.length > 0 && (
        <div className="suggestions">
          {filteredCities.map((city) => (
            <button
              type="button"
              key={city}
              onClick={() => {
                onSearch(city);
                setSearchCity("");
              }}
            >
              📍 {city}
            </button>
          ))}
        </div>
      )}

      {recentSearches.length > 0 && (
        <div className="recent-searches">
          <p>Recent searches</p>

          <div className="recent-list">
            {recentSearches.map((city) => (
              <button
                type="button"
                key={city}
                onClick={() => onSearch(city)}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
