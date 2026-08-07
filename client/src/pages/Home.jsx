import React, { useState } from "react";
import axios from "axios";
import homebg from "../assets/home-bg.jpg";
import WeatherMap from "../components/WeatherMap";

const Home = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        console.log("Latitude:", latitude);
        console.log("Longitude:", longitude);

        <WeatherMap
          onMapClick={(lat, lon) => {
            getWeatherByLocation(lat, lon);
          }}
        />;
      },
      (error) => {
        console.log(error);
        alert("Please allow location permission");
      },
    );
  };

  const getWeatherByLocation = async (lat, lon) => {
    try {
      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
      );

      const data = await response.json();

      console.log(data);

      setWeather(data);
    } catch (error) {
      console.log("Location weather error:", error);
    }
  };

  const searchWeather = async () => {
    if (!city) {
      alert("Enter city name");
      return;
    }

    try {
      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );

      const data = await response.json();

      console.log(data);

      setWeather(data);
    } catch (error) {
      console.log(error);
      alert("Weather not found");
    }
  };

  return (
    <div
      className="min-h-screen bg-gray-100 p-5 bg-cover pt-30 bg-center"
      style={{ backgroundImage: `url(${homebg})` }}
    >
      <div className="max-w-xl mx-auto bg-black/40 p-6 rounded-xl shadow">
        <marquee behavior="" direction="right">
          <h1 className="text-3xl font-bold text-center text-white mb-5">
            <span className="text-orange-500">Check</span> Weather
          </h1>
        </marquee>

        <input
          type="text"
          placeholder="Enter city name"
          className="w-full border p-3 rounded mb-4 text-white"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-400"
          onClick={searchWeather}
        >
          Search
        </button>

        <button
          onClick={getCurrentLocation}
          className="w-full bg-green-500 text-white p-3 rounded mt-4 hover:bg-green-400"
        >
          Current Location
        </button>

        {weather && (
          <div className="mt-5 p-5 rounded bg-white/20 text-white">
            <h2 className="text-2xl font-bold">{weather.name}</h2>

            <p className="mt-2">Temperature: {weather.main?.temp} °C</p>

            <p>Condition: {weather.weather?.[0]?.description}</p>

            <p>Wind: {weather.wind?.speed} m/s</p>

            <p>Humidity: {weather.main?.humidity} %</p>
          </div>
        )}
      </div>

      <div className="mt-20">
        <h2 className="text-3xl text-white font-bold mb-4 text-center underline">Weather Map</h2>
       <div className="relative z-0"> 
        <WeatherMap onMapClick={(lat, lon) => getWeatherByLocation(lat, lon)} />
          </div>
      </div>
    </div>
  );
};

export default Home;
