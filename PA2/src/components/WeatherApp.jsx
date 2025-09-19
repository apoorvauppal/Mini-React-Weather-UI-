import { useState } from "react";
import SearchBar from "./SearchBar"
import WeatherCard from "./WeatherCard";

const mockWeather = {
    Boston: {temp: "60", condition: "Cloudy", icon: ":cloud:"},
    NewYorkCity: { temp: "70", condition: "Windy", icon: ":cyclone:"},
    LosAngeles: {temp:"80", condition: "Sunny", icon: ":sunny:"}
}

export default function WeatherApp(){
    const [loading, setLoading] = useState(false);
    const[weather, setWeather] = useState(null);

    const handleSearch = (city) => {
        setLoading(true);
        setWeather(null);

        setTimeout(() => {
            const data = mockWeather[city] || {temp: "N/A", condition: "Unknown"};
            setWeather({ city, ...data});
            setLoading(false);

        }, 1000);
    };

    return (
        <div className = "app">
            <h1>Weather App</h1>
            <SearchBar onSearch = {handleSearch} />

            {loading && <p>Loading...</p>}
            {!loading && !weather && <p>Enter a city to see the weather.</p>}
            {!loading && weather && (
                <WeatherCard
                city = {weather.city}
                temp={weather.temp}
                condition={weather.condition}
                icon={weather.icon}
                />
            )}
        </div>
    );
}