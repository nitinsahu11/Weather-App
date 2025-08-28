 import Searchbox from "./Searchbox";
import Infobox from "./infobox";
import { useState } from "react";
 
 export default function Weatherapp(){
    const [weatherInfo, setWeatherInfo] = useState({    
        city: "delhi",
        feelslike: 24.84,
        temperature : 25.05,
        tempmin: 25.05,
        tempmax : 25.05,
        humidity: 47,
        weather: "haze", 
    });

    let updateInfo = (newinfo) => {
        setWeatherInfo(newinfo);
    };
     
    return(
      <div style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center", 
    height: "100vh",
    width: "100vw", 
    flexDirection: "column",
    backgroundColor: "white"
}}>
        <h2 style={{color:"black"}} >Weather app by NITIN</h2>
    <Searchbox  updateInfo={updateInfo}/>
    <Infobox info={weatherInfo}/> 
    </div>
    );   
}