import { useState } from "react";

export default function SearchBar({ onSearch }){
    const [city, setCity] = useState("");

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        const trimmed = city.trim();
        if(trimmed !== ""){
            onSearch(trimmed);
            setCity("")
        }
    };

    return (
        <div className = "search-bar">
            <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder = "Enter a city"
            />
            <button onClick = {handleSubmit}>Get Weather</button>
        </div>
    );
}