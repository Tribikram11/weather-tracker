function WeatherCard({ data }) {
  return (
    <div className="weather-card">
      <h3>{data.name}</h3>
      <img src={`http://openweathermap.org/img/wn/${data.weather[0].icon}.png`} alt="Weather icon" />
      <p>Temp: {data.main.temp}°C</p>
      <p>Condition: {data.weather[0].description}</p>
      <p>Humidity: {data.main.humidity}%</p>
      <p>Wind: {data.wind.speed} m/s</p>
    </div>
  );
}

export default WeatherCard;
