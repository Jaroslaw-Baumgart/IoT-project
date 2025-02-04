import React from "react";

interface PressureProps {
  pressure: number;
}

const Pressure: React.FC<PressureProps> = ({ pressure }) => (
  <div className="overlay">
    <h2>Pressure</h2>
    <h4>Contains pressure measurement. Value in [mbar]</h4>
    <p>Pressure: {pressure.toFixed(2)} mbar</p>
  </div>
);

export default Pressure;
