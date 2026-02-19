function WeatherCard({ weather }) {

  const { temp, description, advice } = weather;

  return (
    <>
      <h2>Météo actuelle</h2>
      <p>Température : {temp}°C</p>
      <p>Condition : {description}</p>
      {advice && <p>Conseil : {advice}</p>}
    </>
  );
}

export default WeatherCard;