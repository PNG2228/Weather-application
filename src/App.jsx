import { useState } from "react";
import axios from "axios";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "8defda8f5455a00174f042863e816e7b"; // ✅ Your API key

  const getWeather = async () => {
    if (!city) {
      setError("⚠️ Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(res.data);
    } catch (err) {
      setError("❌ City not found or API error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌤️ Weather App</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "10px", width: "200px" }}
      />
      <button
        onClick={getWeather}
        style={{ marginLeft: "10px", padding: "10px 15px", cursor: "pointer" }}
      >
        Get Weather
      </button>

      {/* Show error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Show loading */}
      {loading && <p>⏳ Fetching weather...</p>}

      {/* Show result */}
      {weather && !loading && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
