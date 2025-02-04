import React from "react";
import Plot from "react-plotly.js";

interface PressureGraphProps {
  data: { x: number[]; y: number[] };
}

const PressureGraph: React.FC<PressureGraphProps> = ({ data }) => (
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
        title: "Pressure",
        xaxis: { title: "Time [s]" },
        yaxis: { title: "Pressure [mbar]" },
      }}
    />
  </>
);

export default PressureGraph;
