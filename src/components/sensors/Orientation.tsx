import React from "react";

interface OrientationProps {
  yaw: number;
  pitch: number;
  roll: number;
}

const Orientation: React.FC<OrientationProps> = ({ yaw, pitch, roll }) => (
  <div className="overlay">
    <h2>Orientation</h2>
    <h4>Contains orientation measurement. Value in [rad]</h4>
    <p>Yaw: {yaw.toFixed(2)}</p>
    <p>Pitch: {pitch.toFixed(2)}</p>
    <p>Roll: {roll.toFixed(2)}</p>
  </div>
);

export default Orientation;
