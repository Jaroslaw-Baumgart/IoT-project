import React from "react";
import Plot from "react-plotly.js";

interface YawGraphProps {
  data: { x: number[]; y: number[] };
}

const YawGraph: React.FC<YawGraphProps> = ({ data }) => (
  <>
    <h1>Yaw</h1>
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
        title: "Yaw",
        xaxis: { title: "Time [s]" },
        yaxis: { title: "Yaw Value [rad]" },
      }}
    />
  </>
);

export default YawGraph;
