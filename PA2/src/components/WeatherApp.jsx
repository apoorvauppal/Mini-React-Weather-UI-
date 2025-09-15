import WeatherCard from "./WeatherCard";

export default function WeatherApp(){
    return(
        <div className="weather-app">
            <h1>Weather App</h1>
            <div className="card-holder">
                <WeatherCard
                city="Boston"
            </div>
        </div>
    )
}