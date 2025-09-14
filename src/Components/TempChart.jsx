import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ApiDataContext } from "../Context/ApiDataContext";
import { useContext } from "react";

const TempChart = () => {
  let { chart } = useContext(ApiDataContext);
  const data = chart;
  // { day: "Fri", temp: 60 },
  // { day: "Sat", temp: 30 },
  // { day: "Sun", temp: 80 },
  // { day: "Mon", temp: 30 },
  // { day: "Fri", temp: 80 },
  // { day: "Sat", temp: 10 },
  // { day: "Sun", temp: 80 },
  // { day: "Fri", temp: 60 },
  // { day: "Sat", temp: 30 },
  // { day: "Sun", temp: 80 },
  // { day: "Mon", temp: 30 },
  // { day: "Fri", temp: 80 },
  // { day: "Sat", temp: 10 },
  // { day: "Sun", temp: 80 },

  return (
    <div className="w-full h-40">
      {/* <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="transparent" />
          <XAxis dataKey="day" stroke="#fff" />
          <YAxis hide />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#fff"
            strokeWidth={2}
            dot={{ r: 1, fill: "#fff" }}
          />
        </LineChart>
      </ResponsiveContainer> */}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          {/* <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={11} />
            </linearGradient>
            <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={1} />
            </linearGradient>
          </defs> */}

          <CartesianGrid stroke="transparent" />
          <XAxis
            dataKey="hour"
            axisLine={false}
            tickLine={false}
            padding={{ left: 20, right: 20 }}
            tick={{ fill: "rgba(255,255,255,0.8)", fontSize: 12 }}
          />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.2)",
              backdropFilter: "blur(8px)",
              color: "#fff",
            }}
            labelStyle={{ color: "#fff" }}
            itemStyle={{ color: "#fff" }}
          />
          {/* تعبئة تحت الخط */}
          <Line
            type="monotone"
            // animationEasing="ease"
            animationDuration={3000}
            dataKey="temp"
            stroke="#fff" //"url(#grad)"
            strokeWidth={2}
            dot={{ r: 4, fill: "#fff" }}
            activeDot={{ r: 0 }}
          />
          {/* طريقة بسيطة لإضافة تعبئة: نفس الـ Line لكن بـ strokeOpacity=0 و fill عبر Area:
        لو حابب Area رسمية استورد <AreaChart, Area> أو استبدل LineChart بـ ComposedChart. */}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TempChart;
