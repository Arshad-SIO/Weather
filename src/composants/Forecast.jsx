function Forecast({ forecast }) {

  return (
    <>
      <h3>Prévision sur 3 jours</h3>
      <ul>
        {forecast.map((day, index) => (
          <li key={index}>
            <p>{day.date}</p>
            <p>{day.temp}°C - {day.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Forecast;