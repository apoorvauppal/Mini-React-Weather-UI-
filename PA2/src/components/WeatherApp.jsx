import WeatherCard from "./WeatherCard";

export default function WeatherApp(){
    return(
        <div className="weather-app">
            <h1>Weather App</h1>
            <div className="card-holder">
                <WeatherCard
                city="Boston"
                temperature={60}
                condition="Cloudy"/>
                <WeatherCard
                city="New York City"
                temperature={70}
                condition="Sunny"/>
                <WeatherCard
                city="Boston"
                temperature={60}
                condition="Cloudy"/>
            </div>
        </div>
    )
}