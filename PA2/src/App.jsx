import './App.css'

function WeatherCard({city, temperature, condition}){
  return(
    <article className='weather-card'>
      <h3>{city} {temperature} {condition}</h3>
    </article>
  );
}


function App() {

  return (
    <>
    <WeatherCard city="Boston: " temperature={78} condition="Sunny" />
    <WeatherCard city="New York City: " temperature={80} condition="Sunny" />
    <WeatherCard city="New York City: " temperature={80} condition="Sunny" />
    </>
  )
}

export default App
