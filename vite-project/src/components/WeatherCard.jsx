import React from 'react';

export default function WeatherCard({ weather }) {
  return (
    <div className="bg-indigo-900 bg-opacity-60 rounded-xl shadow-lg p-8 w-full max-w-md text-center mt-6">
      <h2 className="text-3xl font-semibold mb-2">
        {weather.name}, {weather.sys.country}
      </h2>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
        alt={weather.weather[0].description}
        className="mx-auto"
      />
      <p className="text-6xl font-bold">{Math.round(weather.main.temp)}°C</p>
      <p className="capitalize text-xl italic mb-6">{weather.weather[0].description}</p>

      <div className="flex justify-around text-lg">
        <div>
          <p className="font-semibold">Humidity</p>
          <p>{weather.main.humidity}%</p>
        </div>
        <div>
          <p className="font-semibold">Wind</p>
          <p>{weather.wind.speed} m/s</p>
        </div>
        <div>
          <p className="font-semibold">Pressure</p>
          <p>{weather.main.pressure} hPa</p>
        </div>
      </div>
    </div>
  );
}
