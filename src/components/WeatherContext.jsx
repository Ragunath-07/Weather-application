import { createContext, useState } from "react";
import axios from "axios";

export const WeatherContext = createContext();

export function MyProvider({ children }) {

  const [city,setCity] = useState("")
  const [weather,setWeather] = useState(null)

  function handleCity(evt){
    setCity(evt.target.value)
  }

  function getReport(){
    var weatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=93a0330f0a98acec356c6369d94275f0&units=metric`)

    weatherData.then(function(success){
        setWeather(success.data)
        console.log(success.data)
    })
    .catch(function(errmsg){
      console.error("CITY NOT FOUND:", errmsg)
    })
  }

  return (
    <WeatherContext.Provider value={{ city, setCity, handleCity, getReport, weather, setWeather }}>
      {children}
    </WeatherContext.Provider>
  );
}