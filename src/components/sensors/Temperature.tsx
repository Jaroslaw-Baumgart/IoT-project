import React from "react";

interface TemperatureProps {
  temperature: number;
}

const Temperature: React.FC<TemperatureProps> = ({ temperature }) => (
  <div className="overlay">
    <h2>Temperature</h2>
    <h4>Contains temperature measurement. Range of values: 0:100[°]</h4>
    <p>Temperature: {temperature.toFixed(2)} °C</p>
  </div>
);

export default Temperature;
