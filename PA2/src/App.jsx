import './App.css'

function WeatherCard({city, temperature, condition}){
  return(
    <article className='weather-card'>
      <h3>{city} {temperatue}</h3>
    </article>
  );
}


function App() {

  return (
    <WeatherCard city="Boston" temperature={78} condition="Sunny"/>
  )
}

export default App
