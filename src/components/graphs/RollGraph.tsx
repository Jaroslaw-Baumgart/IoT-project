import React from "react";
import Plot from "react-plotly.js";

interface RollGraphProps {
  data: { x: number[]; y: number[] };
}

const RollGraph: React.FC<RollGraphProps> = ({ data }) => (
  <>
    <h1>Roll</h1>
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
        title: "Roll",
        xaxis: { title: "Time [s]" },
        yaxis: { title: "Yaw Value [rad]" },
      }}
    />
  </>
);

export default RollGraph;
