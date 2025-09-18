import { useState } from "react";
import SearchBar from "./SearchBar"
import WeatherCard from "./WeatherCard";

const mockWeather = {
    Boston: {temp: "60", condition: "Cloudy"},
    NewYorkCity: { temp: "70", condition: "Windy"}
    LosAngeles: {temp:"80", condition: "Sunny"}
}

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
                condition="Windy"/>
                <WeatherCard
                city="Los Angeles"
                temperature={80}
                condition="Sunny"/>
            </div>
        </div>
    )
}