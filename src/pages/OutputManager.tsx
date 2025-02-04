import React, { useState } from "react";
import Slider from "../components/output/Sliders";
import Matrix from "../components/output/Matrix";
import "./OutputManager.css";
import { sendToApi } from "../components/helpers/apiSend";

const OutputManager: React.FC = () => {
  const [rgb, setRgb] = useState({ r: 0, g: 0, b: 0 });
  const [buttonColors, setButtonColors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSliderChange = (color: "r" | "g" | "b", value: number) => {
    setRgb((prevRgb) => ({ ...prevRgb, [color]: value }));
  };

  const handleButtonClick = (id: string) => {
    const buttonIndex = parseInt(id.replace("LED", ""), 10) - 1;
    const axis_x = buttonIndex % 8;
    const axis_y = Math.floor(buttonIndex / 8);

    setButtonColors((prevColors) => ({
      ...prevColors,
      [id]: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    }));

    sendToApi({
      axis_x,
      axis_y,
      r: rgb.r,
      g: rgb.g,
      b: rgb.b,
      reset: 0,
    }).catch((error) => setErrorMessage(error.message));
  };

  const clearMatrix = () => {
    setButtonColors({});
    sendToApi({
      axis_x: 0,
      axis_y: 0,
      r: 0,
      g: 0,
      b: 0,
      reset: 1,
    }).catch((error) => setErrorMessage(error.message));
  };

  return (
    <div className="container-output">
      <Matrix buttonColors={buttonColors} onButtonClick={handleButtonClick} />
      <div className="sliders-container">
        <div id="sliders">
          <Slider color="r" label="R" onChange={handleSliderChange} />
          <Slider color="g" label="G" onChange={handleSliderChange} />
          <Slider color="b" label="B" onChange={handleSliderChange} />
        </div>
        <div
          className="led-preview"
          style={{ backgroundColor: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` }}
        ></div>
      </div>
      <div className="clear-led">
        <button className="matrix-button" onClick={clearMatrix}>
          Clear
        </button>
      </div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
    </div>
  );
};

export default OutputManager;
