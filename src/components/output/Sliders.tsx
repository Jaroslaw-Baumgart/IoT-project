import React from "react";

type SliderProps = {
  color: "r" | "g" | "b";
  label: string;
  onChange: (color: "r" | "g" | "b", value: number) => void;
};

const Slider: React.FC<SliderProps> = ({ color, label, onChange }) => {
  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(255, Math.max(0, parseInt(event.target.value, 10)));
    onChange(color, value);
  };

  return (
    <label className="slider-label">
      {label}
      <input
        type="range"
        className="rgb-slider"
        min="0"
        max="255"
        defaultValue="0"
        onChange={handleSliderChange}
      />
    </label>
  );
};

export default Slider;
