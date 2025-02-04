import React, { useState, useEffect } from "react";
import "./SensorGraphs.css";
import PressureGraph from "../components/graphs/PressureGraph";
import TemperatureGraph from "../components/graphs/TemperatureGraph";
import HumidityGraph from "../components/graphs/HumidityGraph";
import useSensorData from "../components/helpers/apiFetch";

const SensorGraphs: React.FC = () => {
  const [activeGraph, setActiveGraph] = useState("pressure");
  const sensorData = useSensorData();
  const [cnt, setCnt] = useState(0);

  const [pressureData, setPressureData] = useState({
    x: [] as number[],
    y: [] as number[],
  });

  const [temperatureData, setTemperatureData] = useState({
    x: [] as number[],
    y: [] as number[],
  });

  const [humidityData, setHumidityData] = useState({
    x: [] as number[],
    y: [] as number[],
  });

  useEffect(() => {
    const updateData = () => {
      setCnt((prevCnt) => prevCnt + 1);

      setPressureData((prevData) => ({
        x: [...prevData.x.slice(-499), cnt],
        y: [...prevData.y.slice(-499), sensorData.pressure],
      }));

      setTemperatureData((prevData) => ({
        x: [...prevData.x.slice(-499), cnt],
        y: [...prevData.y.slice(-499), sensorData.temperature],
      }));

      setHumidityData((prevData) => ({
        x: [...prevData.x.slice(-499), cnt],
        y: [...prevData.y.slice(-499), sensorData.humidity],
      }));
    };

    const interval = setInterval(updateData, 100);
    return () => clearInterval(interval);
  }, [sensorData, cnt]);

  return (
    <div className="container-sensor">
      <div className="buttons">
        <button
          className={`graph-btn ${activeGraph === "pressure" ? "active" : ""}`}
          onClick={() => setActiveGraph("pressure")}
        >
          Pressure
        </button>
        <button
          className={`graph-btn ${
            activeGraph === "temperature" ? "active" : ""
          }`}
          onClick={() => setActiveGraph("temperature")}
        >
          Temperature
        </button>
        <button
          className={`graph-btn ${activeGraph === "humidity" ? "active" : ""}`}
          onClick={() => setActiveGraph("humidity")}
        >
          Humidity
        </button>
      </div>

      <div className="plot">
        {activeGraph === "pressure" && <PressureGraph data={pressureData} />}
        {activeGraph === "temperature" && (
          <TemperatureGraph data={temperatureData} />
        )}
        {activeGraph === "humidity" && <HumidityGraph data={humidityData} />}
      </div>
    </div>
  );
};

export default SensorGraphs;
