import React from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, CloudLightning, Snowflake } from 'lucide-react';

const WeatherIcon = ({ code, size = 64 }) => {
  // WMO Weather interpretation codes (WW)
  if (code === 0) return <Sun size={size} color="#fbbf24" />;
  if (code >= 1 && code <= 3) return <Cloud size={size} color="#94a3b8" />;
  if (code >= 45 && code <= 48) return <Cloud size={size} color="#64748b" />;
  if (code >= 51 && code <= 67) return <CloudRain size={size} color="#60a5fa" />;
  if (code >= 71 && code <= 77) return <Snowflake size={size} color="#93c5fd" />;
  if (code >= 80 && code <= 82) return <CloudRain size={size} color="#3b82f6" />;
  if (code >= 95) return <CloudLightning size={size} color="#f59e0b" />;
  return <Cloud size={size} color="#94a3b8" />;
};

const WeatherCard = ({ data, location }) => {
  if (!data) return null;

  const { current_weather, daily } = data;
  const temp = Math.round(current_weather.temperature);
  const high = Math.round(daily.temperature_2m_max[0]);
  const low = Math.round(daily.temperature_2m_min[0]);

  return (
    <div className="glass glass-card animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
      <div className="flex-col">
        <h2 style={{ fontSize: '1.5rem', fontWeight: '500' }}>{location}</h2>
        <div className="flex-row" style={{ alignItems: 'flex-end', gap: '0.5rem' }}>
          <h1 style={{ margin: 0 }}>{temp}°</h1>
          <span className="text-secondary" style={{ fontSize: '1.2rem', marginBottom: '0.8rem' }}>C</span>
        </div>
        <div className="flex-row">
          <span className="text-secondary">H: {high}°</span>
          <span className="text-secondary">L: {low}°</span>
        </div>
      </div>

      <div style={{ justifySelf: 'end', textAlign: 'right' }} className="flex-col">
        <WeatherIcon code={current_weather.weathercode} size={80} />
        <p className="text-secondary" style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>
          {current_weather.weathercode === 0 ? 'Clear Sky' : 'Partly Cloudy'}
        </p>
      </div>

      <div style={{ gridColumn: 'span 2', marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }} className="grid-5">
        <div className="flex-col" style={{ alignItems: 'center' }}>
          <Wind size={20} className="text-secondary" />
          <span style={{ fontWeight: '600' }}>{current_weather.windspeed} km/h</span>
          <span className="text-secondary" style={{ fontSize: '0.8rem' }}>Wind</span>
        </div>
        <div className="flex-col" style={{ alignItems: 'center' }}>
          <Droplets size={20} className="text-secondary" />
          <span style={{ fontWeight: '600' }}>72%</span>
          <span className="text-secondary" style={{ fontSize: '0.8rem' }}>Humidity</span>
        </div>
        <div className="flex-col" style={{ alignItems: 'center' }}>
          <Thermometer size={20} className="text-secondary" />
          <span style={{ fontWeight: '600' }}>{Math.round((high + low) / 2)}°</span>
          <span className="text-secondary" style={{ fontSize: '0.8rem' }}>Feel</span>
        </div>
      </div>
    </div>
  );
};

export { WeatherCard, WeatherIcon };
