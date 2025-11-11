export async function fetchWeather(city){
    const apiKey = "f995b0fd903cadb6b2445acbd75b807f"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    
      const res = await fetch(url);
      const data = await res.json();
      return data;
    
    
  }