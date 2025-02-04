import React from "react";
import Plot from "react-plotly.js";

interface PitchGraphProps {
  data: { x: number[]; y: number[] };
}

const PitchGraph: React.FC<PitchGraphProps> = ({ data }) => (
  <>
    <h1>Pitch</h1>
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
        title: "Pitch",
        xaxis: { title: "Time [s]" },
        yaxis: { title: "Yaw Value [rad]" },
      }}
    />
  </>
);

export default PitchGraph;
