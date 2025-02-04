import React from "react";

interface HumidityProps {
  humidity: number;
}

const Humidity: React.FC<HumidityProps> = ({ humidity }) => (
  <div className="overlay">
    <h2>Humidity</h2>
    <h4>Contains humidity measurement. Range of values: 0:100. Value in [%]</h4>
    <p>Humidity: {humidity.toFixed(2)} %</p>
  </div>
);

export default Humidity;
