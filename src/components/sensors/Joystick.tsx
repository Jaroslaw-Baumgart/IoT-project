import React from "react";

interface JoystickProps {
  y_axis: number;
  x_axis: number;
  middle_button: number;
}

const Joystick: React.FC<JoystickProps> = ({
  y_axis,
  x_axis,
  middle_button,
}) => (
  <div className="overlay">
    <h2>Joystick</h2>
    <h4>Contains counter status.</h4>
    <p>Y: {y_axis}</p>
    <p>X: {x_axis}</p>
    <p>Button: {middle_button}</p>
  </div>
);

export default Joystick;
