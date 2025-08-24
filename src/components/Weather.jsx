import { useState } from "react";
import axios from "axios";
import videoBg from "../components/video.mp4";

const Weather = () => {
  const [city, setcity] = useState("");
  const [weather, setweather] = useState("");
  const [temp, settemp] = useState("");
  const [desc, setdesc] = useState("");
  const [showResult,setShowResult]=useState(false);

  function handleCity(evt) {
    setcity(evt.target.value);
  }

  function getWeather() {
    var weatherData = axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7529f37cc13c12bae4885ef3e6ef114c`
    );

    weatherData.then(function (success) {
      console.log(success.data);
      setweather(success.data.weather[0].main);
      setdesc(success.data.weather[0].description);
      settemp(success.data.main.temp);
      setShowResult(true);
    });
  }

  return (
    <div className="relative h-screen w-screen flex justify-center items-center overflow-hidden">
      
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src={videoBg} type="video/mp4" />
      </video>

     
      <div className="bg-blue-200 bg-opacity-80  p-10 rounded-2xl shadow-xl">
        <h1 className="text-2xl font-medium">Weather Report</h1>
        <p>I can give you a weather report about your city!</p>

        <input
          onChange={handleCity}
          type="text"
          className="mt-5 border border-black rounded-lg flex p-2 w-full"
          placeholder="Enter your City Name"
        />

        <button
          onClick={getWeather}
          className="bg-black text-white p-2 rounded-md mt-3 w-full "
        >
          Get Report
        </button>
        {showResult &&(
          <div className="mt-5">
          <h1>
            <b>Weather:</b> {weather}
          </h1>
          <p>
            <b>Temperature:</b> {temp}
          </p>
          <p>
            <b>Description:</b> {desc}
          </p>
        </div>

        )}
        
      </div>
    </div>
  );
};

export default Weather;