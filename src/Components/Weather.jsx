import React from "react";
import { RiCelsiusFill } from "react-icons/ri";
import AirIcon from "@mui/icons-material/Air";
import { WiHumidity } from "react-icons/wi";
import "weather-icons/css/weather-icons.css";
import { ApiDataContext } from "../Context/ApiDataContext";
import { useContext } from "react";
import Lottie from "lottie-react";
import humidity from "../animation/Humidity.json";
import wind from "../animation/Wind.json";
import WeatherIcon from "./WeatherIcon";

// let boxData = [
//   {
//     id: 1,
//     day: "friday",
//     i: "wi-day-showers",
//     state: "Sunny With Rain",
//     deg: 18,
//   },
//   {
//     id: 2,
//     day: "Sunday",
//     i: "wi-hot",
//     state: "Sunny",
//     deg: 30,
//   },
//   {
//     id: 3,
//     day: "Monday",
//     i: "wi-night-showers",
//     state: "Rainy",
//     deg: 15,
//   },
//   {
//     id: 4,
//     day: "friday",
//     i: "wi-day-showers",
//     state: "Sunny With Rain",
//     deg: 18,
//   },
//   {
//     id: 5,
//     day: "Sunday",
//     i: "wi-hot",
//     state: "Sunny",
//     deg: 30,
//   },
// ];
const Weather = () => {
  let { temp, boxData } = useContext(ApiDataContext);
  // console.log(String(temp.icon).endsWith("n"));
  // console.log(temp.icon.toString().endsWith("n"));
  return (
    <div className="row-span-5 grid grid-cols-3">
      <div className="weather-data w-fit ml-9 mt-9">
        <div className="flex relative w-fit text-white">
          <sup className="absolute top-[-10px] right-[-15px] text-3xl">
            <RiCelsiusFill />
          </sup>
          <span className="text-9xl orbitron mb-4 ">{temp.deg}</span>
        </div>
        <span className="text-4xl text-gray-200 nunito font-[100]">
          {temp.description}
        </span>
        <div className="wind w-[190px] flex flex-col text-white mt-9 ">
          <div className="box flex justify-between">
            {/* <span className="text-sm font-[100] flex">
              <AirIcon />
              Wind
            </span> */}
            <div className="flex">
              <div style={{ width: 25 }}>
                <Lottie animationData={wind} loop={true} />
              </div>
              <span className="text-sm">Wind</span>
            </div>
            <div className="flex">
              <div style={{ width: 25 }}>
                <Lottie animationData={humidity} loop={true} />
              </div>
              <span className="text-sm">Humidity</span>
            </div>
          </div>
          <div className="box flex text-2xl justify-between">
            <div>{temp.wind}km/h</div>
            <div>{temp.humidity}%</div>
          </div>
          {/* <div className="box flex flex-col text-2xl mr-10 items-center justify-between">
            <span className="text-sm font-[100]">
              <AirIcon />
              Wind
            </span>
            {temp.wind}km/h
          </div>
          <div className="box flex flex-col text-2xl justify-between items-center ">
            <span className="text-sm font-[100] flex items-center">
              {/* <WiHumidity className="text-xl" /> */}
          {/* <div className="" style={{ width: 30 }}>
                <Lottie animationData={hum} loop={true} />
              </div>
              Humidity
            </span>
            {temp.humidity}%
          </div>  */}
        </div>
      </div>
      <div className="photo flex justify-center">
        {/* <i className="wi wi-day-sunny text-[200px] text-orange-300 mt-8"></i> */}
        <WeatherIcon />
        {/* <img src={temp.icon} alt="" /> */}
      </div>
      <div className="days flex justify-end h-fit">
        <div className="bg-[#0000001a] border-2 w-[60%] border-gray-500 py-6 px-2 rounded-2xl mr-9">
          {boxData &&
            boxData.map((info) => (
              <div key={info.id} className="box flex w-full items-center mb-4">
                {/* <i
                  className={`wi ${info.i} text-white text-2xl w-[30%] ml-4`}
                ></i> */}
                <img src={info.i} className="w-[60px] mr-8"></img>
                <div className="flex flex-col text-white w-[50%]">
                  {info.day}
                  <span className="text-gray-400">{info.state}</span>
                </div>
                <div className="flex relative w-fit text-white mr-4">
                  <sup className="absolute top-[0px] right-[-12px]">
                    <RiCelsiusFill />
                  </sup>
                  <span className="orbitron text-gray-200">{info.deg}</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Weather;
