const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Function to get weather by city name
export const getCurrentWeatherByCity = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found. Please check the spelling and try again.');
      }
      throw new Error('Failed to fetch weather data. Please try again.');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

// Function to get weather by coordinates (latitude, longitude)
export const getCurrentWeatherByCoordinates = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch weather data by location.');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

// Function to get 5-day forecast by city name
export const getForecastByCity = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch forecast data.');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

// Function to get 5-day forecast by coordinates
export const getForecastByCoordinates = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch forecast data by location.');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};