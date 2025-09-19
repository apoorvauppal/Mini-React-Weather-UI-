function WeatherCard({city, temp, condition, icon}){
  return(
    <div className='weather-card'>
      <h3>{city} {temp} {condition} {icon}</h3>
    </div>
  );
}
export default WeatherCard;
