function WeatherCard({city, temp, condition}){
  return(
    <div className='weather-card'>
      <h3>{city} {temp} {condition}</h3>
    </div>
  );
}
export default WeatherCard;
