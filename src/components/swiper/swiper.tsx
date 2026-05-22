import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import "./styles.css";
import { Navigation } from "swiper/modules";
import YawGraph from "../graphs/YawGraph";
import PitchGraph from "../graphs/PitchGraph";
import RollGraph from "../graphs/RollGraph";

const Swiperr: React.FC = () => {
  const [yawData, setYawData] = useState<{ x: number[]; y: number[] }>({
    x: [],
    y: [],
  });
  const [pitchData, setPitchData] = useState<{ x: number[]; y: number[] }>({
    x: [],
    y: [],
  });
  const [rollData, setRollData] = useState<{ x: number[]; y: number[] }>({
    x: [],
    y: [],
  });
  const [cnt, setCnt] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://192.168.0.19/website/getMeasurement.php"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data from API");
        }
        const data = await response.json();

        setCnt((prevCnt) => prevCnt + 1);

        setYawData((prevData) => ({
          x: [...prevData.x.slice(-499), cnt],
          y: [...prevData.y.slice(-499), data.yaw],
        }));

        setPitchData((prevData) => ({
          x: [...prevData.x.slice(-499), cnt],
          y: [...prevData.y.slice(-499), data.pitch],
        }));

        setRollData((prevData) => ({
          x: [...prevData.x.slice(-499), cnt],
          y: [...prevData.y.slice(-499), data.roll],
        }));
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    const interval = setInterval(fetchData, 100);

    return () => clearInterval(interval);
  }, [cnt]);

  return (
    <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
      <SwiperSlide>
        <YawGraph data={yawData} />
      </SwiperSlide>
      <SwiperSlide>
        <PitchGraph data={pitchData} />
      </SwiperSlide>
      <SwiperSlide>
        <RollGraph data={rollData} />
      </SwiperSlide>
    </Swiper>
  );
};

export default Swiperr;
