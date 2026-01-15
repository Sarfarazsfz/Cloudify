import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo]= useState({
        city: "Delhi",
        feels_like: 25.99,
        humidity: 44,
        temp: 25.99,
        tempMax: 25.99,
        tempMin: 25.94,
        weather: "smoke",
    });

    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);
    };
    return (
        <div style={{textAlign:"center"}}>
            <h2 className="Cloudify">Weather App By Cloudify</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    )
}