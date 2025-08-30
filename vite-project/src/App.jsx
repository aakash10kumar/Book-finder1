import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';

const API_KEY = 'e1a855a303e7a86932f0f0a70e9b52e7';

export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function fetchWeather() {
    if (!city) return;
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const query = city.includes(',') ? city : `${city},IN`;
const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`;

console.log('Fetching URL:', url); // NEW: Check this in console

const res = await fetch(url);
console.log('Response status:', res.status); // NEW: Check status code
;
      if (!res.ok) {
        throw new Error('City not found');
      }
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-indigo-700 flex flex-col items-center justify-center p-6 text-white font-sans">
      <h1 className="text-4xl font-bold mb-8 drop-shadow-lg">🌤️ Weather</h1>

      <SearchBar city={city} setCity={setCity} fetchWeather={fetchWeather} />

      {loading && <p className="text-lg mt-4">Loading...</p>}
      {error && <p className="text-red-400 font-semibold mt-4">{error}</p>}
      {weather && <WeatherCard weather={weather} />}

      <footer className="mt-12 text-indigo-200 text-sm">
        Powered by{' '}
        <a
          href="https://openweathermap.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          OpenWeatherMap
        </a>
      </footer>
    </div>
  );
}
