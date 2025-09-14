import React from "react";
import LocationOnTwoToneIcon from "@mui/icons-material/LocationOnTwoTone";
import { ApiDataContext } from "../Context/ApiDataContext";
import { useContext } from "react";
import moment from "moment";

const Location = () => {
  let { temp } = useContext(ApiDataContext);
  return (
    <div className="row-span-1 flex justify-center items-center text-white">
      <div className="flex">
        <LocationOnTwoToneIcon className="mr-2" />
        {temp.city}, {temp.country}
        <span className="ml-2 text-gray-100">
          {moment().format("Do MMMM")}
          {/* {moment().format("Do YYYY, h:mm:ss a")} */}
        </span>
      </div>
    </div>
  );
};

export default Location;
