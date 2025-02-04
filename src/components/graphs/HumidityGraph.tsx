import React from "react";
import Plot from "react-plotly.js";

interface HumidityGraphProps {
  data: { x: number[]; y: number[] };
}

const HumidityGraph: React.FC<HumidityGraphProps> = ({ data }) => (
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
        title: "Humidity",
        xaxis: { title: "Time [s]" },
        yaxis: { title: "Humidity [%]" },
      }}
    />
  </>
);

export default HumidityGraph;
