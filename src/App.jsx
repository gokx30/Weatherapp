import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import Forecast from './components/Forecast';
import background from './assets/background.png';

const SPECIAL_REGIONS = {
  'kerala': { search: 'Kochi', filterTerms: ['india'], display: 'Kerala, India' },
  'goa': { search: 'Panaji', filterTerms: ['india'], display: 'Goa, India' },
  'kashmir': { search: 'Srinagar', filterTerms: ['india'], display: 'Kashmir, India' },
  'bali': { search: 'Denpasar', filterTerms: ['indonesia'], display: 'Bali, Indonesia' },
  'hawaii': { search: 'Honolulu', filterTerms: ['usa'], display: 'Hawaii, USA' },
  'texas': { search: 'Austin', filterTerms: ['usa'], display: 'Texas, USA' },
  'california': { search: 'Los Angeles', filterTerms: ['usa'], display: 'California, USA' }
};

const parseSearchQuery = (query) => {
  let city = query.trim();
  let filterTerms = [];

  // Check for comma
  if (city.includes(',')) {
    const parts = city.split(',');
    city = parts[0].trim();
    filterTerms = parts.slice(1).map(p => p.trim().toLowerCase());
  } else {
    // If no comma, check if it ends with common country names (like "india", "usa", "uk", "japan", "germany")
    const commonCountries = ['india', 'ind', 'usa', 'us', 'uk', 'japan', 'jp', 'canada', 'ca', 'australia', 'au', 'germany', 'de', 'france', 'fr'];
    const words = city.split(/\s+/);
    if (words.length > 1) {
      const lastWord = words[words.length - 1].toLowerCase();
      if (commonCountries.includes(lastWord)) {
        filterTerms = [lastWord];
        city = words.slice(0, -1).join(' ');
      }
    }
  }

  return { city, filterTerms };
};

const findBestMatch = (results, filterTerms) => {
  if (!results || results.length === 0) return null;

  if (filterTerms && filterTerms.length > 0) {
    for (const term of filterTerms) {
      const normalizedTerm = term.toLowerCase().trim();
      if (!normalizedTerm) continue;

      const match = results.find(r => 
        (r.country && r.country.toLowerCase().includes(normalizedTerm)) ||
        (r.admin1 && r.admin1.toLowerCase().includes(normalizedTerm)) ||
        (r.country_code && r.country_code.toLowerCase() === normalizedTerm)
      );
      if (match) return match;
    }
  }

  return results[0]; // Fallback to first result
};

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [locationName, setLocationName] = useState('London');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityInput) => {
    setLoading(true);
    setError(null);
    try {
      const normalizedQuery = cityInput.trim().toLowerCase();
      let searchQuery = cityInput;
      let filterTerms = [];
      let overrideDisplayName = null;

      if (SPECIAL_REGIONS[normalizedQuery]) {
        searchQuery = SPECIAL_REGIONS[normalizedQuery].search;
        filterTerms = SPECIAL_REGIONS[normalizedQuery].filterTerms;
        overrideDisplayName = SPECIAL_REGIONS[normalizedQuery].display;
      } else {
        const parsed = parseSearchQuery(cityInput);
        searchQuery = parsed.city;
        filterTerms = parsed.filterTerms;
      }

      // 1. Geocoding API to get Lat/Lon (fetch up to 10 results to search within)
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=10&language=en&format=json`);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found');
      }

      // Find the best match out of the 10 results based on filter terms
      const bestMatch = findBestMatch(geoData.results, filterTerms);
      if (!bestMatch) {
        throw new Error('City not found');
      }

      const { latitude, longitude, name, country } = bestMatch;
      setLocationName(overrideDisplayName || `${name}, ${country}`);

      // 2. Forecast API
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      const weatherData = await weatherRes.json();
      setWeatherData(weatherData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('London');
  }, []);

  const getThemeClass = (code) => {
    if (code === 0) return 'theme-clear';
    if (code >= 1 && code <= 3) return 'theme-cloudy';
    if (code >= 45 && code <= 48) return 'theme-fog';
    if (code >= 51 && code <= 67) return 'theme-rain';
    if (code >= 71 && code <= 77) return 'theme-snow';
    if (code >= 80 && code <= 82) return 'theme-rain';
    if (code >= 95) return 'theme-storm';
    return 'theme-default';
  };

  const weatherCode = weatherData?.current_weather?.weathercode ?? 0;
  const themeClass = getThemeClass(weatherCode);

  return (
    <div className={`app-container ${themeClass}`} style={{ backgroundImage: `url(${background})` }}>
      <div className="background-overlay"></div>
      
      <main className="content-wrapper">
        <header className="animate-fade-in" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h1>SkyCast</h1>
          <p className="text-secondary">Premium Weather Intelligence</p>
        </header>

        <SearchBar onSearch={fetchWeather} />

        {loading && (
          <div className="glass flex-row justify-center" style={{ padding: '2rem', textAlign: 'center' }}>
            <p>Scanning the atmosphere...</p>
          </div>
        )}

        {error && (
          <div className="glass" style={{ padding: '2rem', textAlign: 'center', color: '#f87171' }}>
            <p>Error: {error}</p>
          </div>
        )}

        {!loading && !error && weatherData && (
          <>
            <WeatherCard data={weatherData} location={locationName} />
            <Forecast daily={weatherData.daily} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
