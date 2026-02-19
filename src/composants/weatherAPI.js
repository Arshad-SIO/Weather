import { useState, useEffect } from "react";

function weatherAPI(){

    const [weather, setWeather] = useState("");
    const city = "Paris";
    const apiKey = "ddda51e43b2737933ec8e855e8f24297";

    useEffect(() => {
        fetch("https://api.openweathermap.org/data/2.5/weather?q={city}&appid={apiKey}")
        .then((response) => response.json())
        .then((data) => setWeather(data))
    }, [weatherAPI, setWeather]);

    return (
    <>
      <h2>Application météo</h2>

        <div>
          <h3>{weather.name}</h3>
          <p>Température : {weather.main.temp} °C</p>
          <p>Météo : {weather.weather[0].description}</p>
        </div>
        
    </>
  );

}

export default weatherAPI();
