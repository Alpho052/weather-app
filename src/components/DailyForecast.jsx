import './DailyForecast.css';

function DailyForecast({ data }) {
  // Placeholder data - we'll add real API data in Phase 10
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const dailyData = days.map((day, index) => ({
    day,
    date: new Date(Date.now() + index * 86400000).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    }),
    icon: ['☀️', '🌤️', '☁️', '🌧️', '⛈️', '❄️', '🌫️'][index],
    condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy', 'Thunderstorm', 'Snowy', 'Foggy'][index],
    maxTemp: Math.round(25 - index * 1.5),
    minTemp: Math.round(15 - index * 1),
    rainChance: [5, 10, 30, 70, 80, 40, 20][index],
    windSpeed: Math.round(10 + index * 1.5)
  }));

  return (
    <div className="daily-forecast">
      <h2>7-Day Forecast</h2>
      <div className="forecast-grid">
        {dailyData.map((day, index) => (
          <div key={index} className="forecast-card">
            <div className="forecast-header">
              <p className="forecast-day">{day.day}</p>
              <p className="forecast-date">{day.date}</p>
            </div>
            <div className="forecast-icon">{day.icon}</div>
            <p className="forecast-condition">{day.condition}</p>
            <div className="forecast-temps">
              <span className="temp-max">{day.maxTemp}°</span>
              <span className="temp-min">{day.minTemp}°</span>
            </div>
            <div className="forecast-footer">
              <p className="forecast-rain">🌧️ {day.rainChance}%</p>
              <p className="forecast-wind">💨 {day.windSpeed} m/s</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DailyForecast;