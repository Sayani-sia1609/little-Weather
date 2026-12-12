
function getWeatherInfo(code) {
  if (code === 0) {
    return { label: "Clear Sky", icon: "☀️", mood: "sunny" };
  }

  if ([1, 2].includes(code)) {
    return { label: "Partly Cloudy", icon: "🌤️", mood: "cloudy" };
  }

  if (code === 3) {
    return { label: "Overcast", icon: "☁️", mood: "cloudy" };
  }

  if ([45, 48].includes(code)) {
    return { label: "Foggy", icon: "🌫️", mood: "cloudy" };
  }

  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return { label: "Rainy", icon: "🌧️", mood: "rainy" };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { label: "Snowy", icon: "❄️", mood: "snowy" };
  }

  if ([95, 96, 99].includes(code)) {
    return { label: "Thunderstorm", icon: "⛈️", mood: "rainy" };
  }

  return { label: "Weather conditions", icon: "🌈", mood: "sunny" };
}

function WeatherCard({ city, weather }) {
  if (!weather) return null;

  const condition = getWeatherInfo(weather.weather_code);

  return (
    <div className={`weather-card ${condition.mood}`}>
      <p className="eyebrow">CURRENT WEATHER</p>

      <h2>{city}</h2>

      <div className="main-weather-icon">
        {condition.icon}
      </div>

      <h1>{weather.temperature_2m}°C</h1>

      <p className="weather-condition">
        {condition.label}
      </p>

      <p>Feels like {weather.apparent_temperature}°C</p>
    </div>
  );
}

export default WeatherCard;
