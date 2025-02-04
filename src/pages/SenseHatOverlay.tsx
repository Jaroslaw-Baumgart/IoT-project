import React from "react";
import useSensorData from "../components/helpers/apiFetch";
import Orientation from "../components/sensors/Orientation";
import Temperature from "../components/sensors/Temperature";
import Pressure from "../components/sensors/Pressure";
import Humidity from "../components/sensors/Humidity";
import Joystick from "../components/sensors/Joystick";
import "./SenseHatOverlay.css";

const SenseHatOverlay: React.FC = () => {
  const {
    yaw,
    pitch,
    roll,
    temperature,
    humidity,
    pressure,
    y_axis,
    x_axis,
    middle_button,
  } = useSensorData();

  return (
    <div className="container-sense">
      <Orientation yaw={yaw} pitch={pitch} roll={roll} />
      <Temperature temperature={temperature} />
      <Pressure pressure={pressure} />
      <Humidity humidity={humidity} />
      <Joystick y_axis={y_axis} x_axis={x_axis} middle_button={middle_button} />
    </div>
  );
};

export default SenseHatOverlay;
