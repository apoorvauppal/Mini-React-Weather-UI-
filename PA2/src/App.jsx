import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function WeatherCard({city, temperature, condition}){
  return(
    <article className='weather-card'>
      <h3>{city}</h3>
      <p>{temperature}</p>
      <p>{condition}</p>
    </article>
  );
}


function App() {
  const [count, setCount] = useState(0)

  return (
    <WeatherCard city="Boston" temperature={78} condition="Sunny"></WeatherCard>
  )
}

export default App
