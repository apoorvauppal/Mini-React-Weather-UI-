import './App.css'
import WeatherApp from "./components/WeatherApp"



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
