import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./Searchbox.css" ;
import { useState } from 'react';
export default function Searchbox({updateInfo}){  
     let [city,setCity] = useState("");
      let [error,setError] = useState(false);
     
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "bbf098d8cb0331f74c5868093f64c9cc";

    let getWeatherInfo = async() => {
      
        let response = await fetch (
            `${API_URL}?q=${city}&appid=${API_KEY}&units=metric `
        );
        let jsonResponse = await response.json();
      
        let result = {
            city:city,
            temperature: jsonResponse.main.temp,
            tempmin: jsonResponse.main.temp_min,
            tempmax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelslike: jsonResponse.main.feels_like,
            weather : jsonResponse.weather[0].description,
        };
        console.log(result);
        return result;  
    
    };

    let handleChange = (evt) => {
        setCity(evt.target.value);
    };
     
    let handleSubmit = async (evt) => {
       
        evt.preventDefault();
        console.log(city);
        setCity("");
        let newinfo = await getWeatherInfo();
        updateInfo(newinfo);
     
    };
  return (
    <div className="Searchbox">
       
        <form onSubmit={handleSubmit}>
            <TextField
             id="city" 
             label="City name"
              variant="outlined" 
              required
               value = {city}
               onChange={handleChange}/>
            <br></br>
              <br></br>
              <Button variant="contained" type="submit">
               Search
            </Button> 
            {/* {error && <p style ={{color: "red"}}> no such place exists!</p>} */}
        </form>
    </div>
  ) ;  
} 