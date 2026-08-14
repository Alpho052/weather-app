import './CurrentWeather.css';

function CurrentWeather({ data }) {
  if (!data) return null;

  const temp = Math.round(data.current?.temp || data.main?.temp || 0);
  const description = data.current?.weather?.[0]?.main || 
                     data.weather?.[0]?.main || 
                     'Unknown';

  return (
    <div className="current-weather">
      <div className="weather-main">
        <div className="temperature-display">
          <span className="temperature">{temp}°C</span>
          <span className="description">{description}</span>
        </div>
        <div className="weather-icon-large">
          🌤️
        </div>
      </div>
      <div className="location-info">
        <p><strong>{data.name || 'Unknown'}</strong></p>
        <p>{data.sys?.country || ''}</p>
      </div>
    </div>
  );
}

export default CurrentWeather;