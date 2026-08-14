import { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import { getCurrentWeatherByCity, getForecastByCity, getCurrentWeatherByCoordinates, getForecastByCoordinates } from './services/weatherApi';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('London');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Fetch weather data when city changes
  useEffect(() => {
    fetchWeatherData(city);
  }, [city]);

  const fetchWeatherData = async (cityName) => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch current weather
      const weather = await getCurrentWeatherByCity(cityName);
      setWeatherData(weather);

      // Fetch forecast
      const forecast = await getForecastByCity(cityName);
      setForecastData(forecast);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  };

  // Load initial weather on page load
  useEffect(() => {
    fetchWeatherData('London');
  }, []);

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('darkMode', !isDarkMode);
  };

  // Load theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme) {
      setIsDarkMode(JSON.parse(savedTheme));
    }
  }, []);

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <header className="header">
        <div className="header-content">
          <h1>🌤️ Weather App</h1>
          <button 
            className="theme-toggle"
            onClick={handleThemeToggle}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="main-content">
        <SearchBar onSearch={setCity} />
        
        {loading && <Loading />}
        {error && <ErrorMessage message={error} />}
        
        {weatherData && !loading && !error && (
          <>
            <CurrentWeather data={weatherData} />
            <WeatherDetails data={weatherData} />
            <HourlyForecast data={weatherData} forecastData={forecastData} />
            <DailyForecast data={weatherData} forecastData={forecastData} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;