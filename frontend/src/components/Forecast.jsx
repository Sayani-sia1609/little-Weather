
function getWeatherInfo(code) {
  if (code === 0) return { label: "Clear", icon: "☀️" };
  if ([1, 2].includes(code)) return { label: "Partly cloudy", icon: "🌤️" };
  if (code === 3) return { label: "Cloudy", icon: "☁️" };
  if ([45, 48].includes(code)) return { label: "Foggy", icon: "🌫️" };
  if ([51, 53, 55, 61, 63, 65].includes(code)) {
    return { label: "Rainy", icon: "🌧️" };
  }
  if ([71, 73, 75, 77].includes(code)) {
    return { label: "Snowy", icon: "❄️" };
  }
  if ([80, 81, 82].includes(code)) {
    return { label: "Rain showers", icon: "🌦️" };
  }
  if ([95, 96, 99].includes(code)) {
    return { label: "Thunderstorm", icon: "⛈️" };
  }

  return { label: "Unknown", icon: "🌡️" };
}

function Forecast({ forecast }) {
  if (!forecast || !forecast.time) {
    return <p>Forecast unavailable.</p>;
  }

  return (
    <div className="forecast">
      <h2>5-Day Forecast</h2>

      <div className="forecast-container">
        {forecast.time.map((date, index) => {
          const weather = getWeatherInfo(
            forecast.weather_code[index]
          );

          const day = new Date(
            date + "T00:00:00"
          ).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric"
          });

          return (
            <div className="forecast-card" key={date}>
              <h3>{day}</h3>

              <div className="forecast-icon">
                {weather.icon}
              </div>

              <p>{weather.label}</p>

              <div className="forecast-temperatures">
                <strong>
                  {forecast.temperature_2m_max[index]}°
                </strong>

                <span>
                  {forecast.temperature_2m_min[index]}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Forecast;
