import React from "react";
import { ApiDataContext } from "../Context/ApiDataContext";
import { useContext } from "react";
import Lottie from "lottie-react";
import sun from "../animation/sunny.json";
import moon from "../animation/Moon.json";
import rain from "../animation/Rain.json";

function getWeatherCategory(id) {
  if (id >= 200 && id < 300) return "thunder"; // عواصف رعدية
  if (id >= 300 && id < 400) return "drizzle"; // رذاذ
  if (id >= 500 && id < 600) return "rain"; // مطر
  if (id >= 600 && id < 700) return "snow"; // ثلج
  if (id >= 700 && id < 800) return "atmosphere"; // ضباب، ضباب دخاني
  if (id === 800) return "clear"; // صافي
  if (id > 800 && id < 805) return "clouds"; // سحب
  return "clear";
}

const WeatherIcon = () => {
  let { temp } = useContext(ApiDataContext);
  let cat = getWeatherCategory(temp.id);
  // let cat = getWeatherCategory(500);
  let isDay = String(temp.icon).endsWith("d");
  // let isDay = true;
  let state;
  switch (cat) {
    case "clear":
      state = isDay ? sun : moon;
      break;
    case "rain":
      state = rain;
      break;
    default:
      state = sun;
  }
  return (
    <div style={{ width: 400 }}>
      <Lottie animationData={state} loop={true} />
    </div>
  );
};

export default WeatherIcon;
