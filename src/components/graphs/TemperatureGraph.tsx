import React from "react";
import Plot from "react-plotly.js";

interface TemperatureGraphProps {
  data: { x: number[]; y: number[] };
}

const TemperatureGraph: React.FC<TemperatureGraphProps> = ({ data }) => (
  <>
    <Plot
      data={[
        {
          type: "scatter",
          mode: "lines",
          x: data.x.map((value) => value / 10),
          y: data.y,
        },
      ]}
      layout={{
        width: 640,
        height: 480,
        title: "Temperature",
        xaxis: { title: "Time [s]" },
        yaxis: { title: "Temperature [°C]" },
      }}
    />
  </>
);

export default TemperatureGraph;
