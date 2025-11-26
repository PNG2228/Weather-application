function WeatherCard({ weather }) {
  if (!weather || !weather.sys || !weather.main || !weather.weather) {
    return null; // prevent crashing when data is not ready
  }

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        border: "1px solid #FF0000",
        borderRadius: "10px",
        display: "inline-block",
        background:"#87CEEB",
      }}
    >
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>
      <h3>{Math.round(weather.main.temp)}°C</h3>
      <p>
        {weather.weather[0].main} - {weather.weather[0].description}
      </p>
      <img
        src={
          weather.weather[0].icon
            ? `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`
            : "https://openweathermap.org/img/wn/01d@2x.png" // fallback sun icon
        }
        alt={weather.weather[0].description || "weather icon"}
      />
    </div>
  );
}

export default WeatherCard;
