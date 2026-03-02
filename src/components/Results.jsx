import React from 'react';
import './Results.css';

const Results = ({ data, type }) => {
  if (!data) return null;

  // render based on type
  switch (type) {
    case 'current':
      return (
        <div className="results glass">
          <h2>Current Weather</h2>
          <p>Location: {data.location?.name}, {data.location?.country}</p>
          <p>Temperature: {data.current?.temperature}°C</p>
          <p>Condition: {data.current?.weather_descriptions?.join(', ')}</p>
        </div>
      );
    case 'forecast':
      return (
        <div className="results glass">
          <h2>Forecast</h2>
          {data.forecast &&
            Object.entries(data.forecast).map(([date, info]) => (
              <div key={date} className="forecast-day">
                <h3>{date}</h3>
                <p>Max: {info.maxtemp}°C, Min: {info.mintemp}°C</p>
                <p>{info.condition?.text}</p>
              </div>
            ))}
        </div>
      );
    case 'historical':
      return (
        <div className="results glass">
          <h2>Historical</h2>
          {data.historical &&
            Object.entries(data.historical).map(([date, info]) => (
              <div key={date} className="historical-day">
                <h3>{date}</h3>
                <p>Avg Temp: {info.avgtemp}°C</p>
                <p>{info.condition?.text}</p>
              </div>
            ))}
        </div>
      );
    case 'marine':
      return (
        <div className="results glass">
          <h2>Marine</h2>
          <p>Wind Speed: {data.marine?.windspeed_knots} knots</p>
          <p>Wave Height: {data.marine?.wave_height_m} m</p>
          <p>Temperature: {data.marine?.water_temp_c}°C</p>
        </div>
      );
    case 'location':
      return (
        <div className="results glass">
          <h2>Location Info</h2>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      );
    default:
      return null;
  }
};

export default Results;
