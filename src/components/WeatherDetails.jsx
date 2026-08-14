import './WeatherDetails.css';

function WeatherDetails({ data }) {
  if (!data) return null;

  const details = [
    {
      label: 'Feels Like',
      value: `${Math.round(data.main?.feels_like || 0)}°C`,
      icon: '🌡️'
    },
    {
      label: 'Humidity',
      value: `${data.main?.humidity || 0}%`,
      icon: '💧'
    },
    {
      label: 'Wind Speed',
      value: `${Math.round(data.wind?.speed || 0)} m/s`,
      icon: '💨'
    },
    {
      label: 'Pressure',
      value: `${data.main?.pressure || 0} hPa`,
      icon: '⛅'
    },
    {
      label: 'Visibility',
      value: `${(data.visibility / 1000).toFixed(1) || 0} km`,
      icon: '👁️'
    },
    {
      label: 'Sunrise',
      value: new Date(data.sys?.sunrise * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      icon: '🌅'
    },
    {
      label: 'Sunset',
      value: new Date(data.sys?.sunset * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      icon: '🌇'
    }
  ];

  return (
    <div className="weather-details">
      <h2>Weather Details</h2>
      <div className="details-grid">
        {details.map((detail, index) => (
          <div key={index} className="detail-card">
            <div className="detail-icon">{detail.icon}</div>
            <div className="detail-info">
              <p className="detail-label">{detail.label}</p>
              <p className="detail-value">{detail.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherDetails;