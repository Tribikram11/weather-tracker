import { useState } from 'react'
import { fetchWeather } from './api/weatherAPI';
import SearchBar from './components/searchBar';
import WeatherCard from './components/weatherCard';
import './App.css'

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSearch() {
    if (!city) return;

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const data = await fetchWeather(city);

      if (data.cod === "404") {
        setError("City not found ❌");
      } else {
        setWeatherData(data);
      }
    } catch (err) {
      setError("Something went wrong 😢");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
     <h2>Weather App</h2>

      <SearchBar city={city} setCity={setCity} onSearch={handleSearch} />

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weatherData && weatherData.main && <WeatherCard data={weatherData} />}
    </div>
  )
}

export default App
