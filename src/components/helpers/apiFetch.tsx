import { useState, useEffect } from "react";

interface SensorData {
  yaw: number;
  pitch: number;
  roll: number;
  temperature: number;
  humidity: number;
  pressure: number;
  y_axis: number;
  x_axis: number;
  middle_button: number;
}

const useSensorData = (): SensorData => {
  const [data, setData] = useState<SensorData>({
    yaw: 0,
    pitch: 0,
    roll: 0,
    temperature: 0,
    humidity: 0,
    pressure: 0,
    y_axis: 0,
    x_axis: 0,
    middle_button: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://192.168.0.19/website/getMeasurement.php"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const newData: SensorData = await response.json();
        setData(newData);
      } catch (error) {
        console.error("Error fetching data from API:", error);
      }
    };

    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  return data;
};

export default useSensorData;
