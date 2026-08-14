import './HourlyForecast.css';

function HourlyForecast({ data }) {
  // Placeholder - we'll add real data in Phase 9
  const hourlyData = [
    { time: '10 AM', temp: 22, icon: '☀️', rain: 5 },
    { time: '11 AM', temp: 23, icon: '🌤️', rain: 5 },
    { time: '12 PM', temp: 25, icon: '☀️', rain: 0 },
    { time: '1 PM', temp: 24, icon: '🌤️', rain: 10 },
    { time: '2 PM', temp: 21, icon: '🌧️', rain: 60 },
    { time: '3 PM', temp: 20, icon: '🌧️', rain: 70 },
    { time: '4 PM', temp: 18, icon: '🌧️', rain: 80 },
    { time: '5 PM', temp: 17, icon: '⛅', rain: 50 },
  ];

  return (
    <div className="hourly-forecast">
      <h2>24-Hour Forecast</h2>
      <div className="hourly-scroll">
        {hourlyData.map((hour, index) => (
          <div key={index} className="hourly-card">
            <p className="hourly-time">{hour.time}</p>
            <div className="hourly-icon">{hour.icon}</div>
            <p className="hourly-temp">{hour.temp}°C</p>
            <p className="hourly-rain">🌧️ {hour.rain}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HourlyForecast;