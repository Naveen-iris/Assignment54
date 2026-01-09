import React from 'react';

function WeatherDisplay({ weatherData }) {
  return (
    <div>
      
      <p>{`The city name is ${weatherData.city}`}</p>
      <p>{`The current temperature is ${weatherData.temp}°C`}</p>
    </div>
  );
}

export default function WeatherInfo() {
  const weather = { city: "Chennai", temp: 30 };

  return (
    <div>
      <h2>1. Weather Info (Props)</h2>
      <WeatherDisplay weatherData={weather} />
    </div>
  );
}