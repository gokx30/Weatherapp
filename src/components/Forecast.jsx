import React from 'react';
import { WeatherIcon } from './WeatherCard';

const Forecast = ({ daily }) => {
  if (!daily) return null;

  // We skip today (index 0) and show next 5 days
  const nextDays = daily.time.slice(1, 6).map((time, index) => {
    const date = new Date(time);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    
    return {
      day: dayName,
      max: Math.round(daily.temperature_2m_max[index + 1]),
      min: Math.round(daily.temperature_2m_min[index + 1]),
      code: daily.weathercode[index + 1]
    };
  });

  return (
    <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <h3 className="text-secondary" style={{ marginBottom: '1rem', paddingLeft: '0.5rem' }}>Next 5 Days</h3>
      <div className="grid-5" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
        {nextDays.map((day, i) => (
          <div key={i} className="glass flex-col" style={{ padding: '1.25rem', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{day.day}</span>
            <WeatherIcon code={day.code} size={32} />
            <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
              <span style={{ fontWeight: '600' }}>{day.max}°</span>
              <span className="text-secondary">{day.min}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
