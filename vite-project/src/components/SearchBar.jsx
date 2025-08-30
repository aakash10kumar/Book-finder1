import React from 'react';

export default function SearchBar({ city, setCity, fetchWeather }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      fetchWeather();
    }
  };

  return (
    <div className="flex w-full max-w-md mb-6">
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-grow rounded-l-lg p-3 text-black focus:outline-none"
      />
      <button
        onClick={fetchWeather}
        className="bg-indigo-900 px-6 rounded-r-lg hover:bg-indigo-800 transition"
      >
        Search
      </button>
    </div>
  );
}
