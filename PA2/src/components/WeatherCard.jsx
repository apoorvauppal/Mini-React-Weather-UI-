function WeatherCard({city, temperature, condition}){
  return(
    <div className='weather-card'>
      <h3>{city} {temperature} {condition}</h3>
    </div>
  );
}
export default WeatherCard;
