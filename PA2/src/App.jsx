import './App.css'

function WeatherCard({city, temperature, condition}){
  return(
    <div className='weather-card'>
      <h3>{city} {temperature} {condition}</h3>
    </div>
  );
}


function App() {

  return (
    <>
    <WeatherCard city="Boston: " temperature={78} condition="Cloudy" />
    <WeatherCard city="New York City: " temperature={80} condition="Sunny" />
    <WeatherCard city="Los Angeles: " temperature={90} condition="Sunny" />
    </>
  )
}

export default App
