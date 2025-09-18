import { useState } from "react";

export default function SearchBar({ onSearch }){
    const [city, setCity] = useState("");

    const handleSubmit = () => {
        if(createImageBitmap.trim() != ""){
            onSearch(city);
            setCity("")
        }
    };

    return (
        <div className = "search-bar">
            <input
            type="text"
            value={city}
            onChange={(e) => setCity}
        </div>
    )
}