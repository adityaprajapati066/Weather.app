import React from "react";
import { Link } from "react-router-dom";

const Section = () => {
  return (
    <div className='bg-[url("https://openweathermap.org/img/extended-features-list-with-bg-image_default.png")] w-full h-600 bg-cover bg-center'>
      <div className="text-left mb-5 w-170 ">
        <h1 className="text-white pt-20 pl-30 font-bold text-[34px]">
          All-in-One Weather Data,One <span>Simple Call</span>
        </h1>
        <p className="text-white mt-5 ml-30 ">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate
          corporis, delectus ipsum maxime optio cum libero sapiente eos vel
          illum dolor ad natus. Iusto nemo nobis, ut ullam optio iste!
        </p>
      </div>
      <ul className="text-white flex gap-2 ml-30">
        <li className="border px-3 py-3 rounded-full bg-orange-600">
          <Link to="https://openweathermap.org/price#one_call">Start Free</Link>
        </li>
        <li className="border px-3 py-3 rounded-full">
          <Link to="https://openweathermap.org/api/one-call-4?collection=one_call_api">
            Expore API Docs
          </Link>
        </li>
      </ul>
      <ul className="text-white grid grid-cols-2 w-120 ml-30 mt-10">
        <li className="p-1">
          {" "}
          <div className="flex gap-2">
            <img
              src="https://openweathermap.org/img/white_tick.svg"
              alt=""
              width="22"
              className="bg-orange-600 rounded-full"
            />
            <span className="">Current Conditions</span>
          </div>
        </li>
        <li className="p-1">
          <div className="flex gap-2">
            <img
              src="https://openweathermap.org/img/white_tick.svg"
              alt=""
              width="22"
              className="bg-orange-600 rounded-4xl"
            />
            <span>1-Minute Forecast</span>
          </div>
        </li>
        <li className="p-1">
          <div className="flex gap-2">
            <img
              src="https://openweathermap.org/img/white_tick.svg"
              alt=""
              width="22"
              className="bg-orange-600 rounded-4xl"
            />
            <span>15-Minute Forecast Timeline</span>
          </div>
        </li>
        <li className="p-1">
          <div className="flex gap-2">
            <img
              src="https://openweathermap.org/img/white_tick.svg"
              alt=""
              width="22"
              className="bg-orange-600 rounded-4xl"
            />
            <span>Hourly Weather Timeline</span>
          </div>
        </li>
        <li className="p-1">
          <div className="flex gap-2">
            <img
              src="https://openweathermap.org/img/white_tick.svg"
              alt=""
              width="22"
              className="bg-orange-600 rounded-4xl"
            />
            <span>Daily Weather Timeline</span>
          </div>
        </li>
        <li className="p-1">
          <div className="flex gap-2">
            <img
              src="https://openweathermap.org/img/white_tick.svg"
              alt=""
              width="22"
              className="bg-orange-600 rounded-4xl"
            />
            <span>National Weather Alerts</span>
          </div>
        </li>
      </ul>
      <p className="text-white mt-9 ml-30 font-sm">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, rerum?
      </p>

      <div className="text-center w-150 ml-80">
        <h1 className="text-[44px] font-bold mt-20 text-center">
          <span className="text-white">One platform.</span>
          <span className="text-orange-500">Every type of weather data.</span>
        </h1>
      </div>
      <div>
        <ul className="flex gap-4 ml-40 mt-10">
          <li>
            <div className="bg-white w-70 h-90 rounded-3xl">
              <div className="p-2">
                <img
                  src="https://openweathermap.org/payload/api/media/file/icon_clock.svg"
                  alt=""
                />
                <p className="mt-10 font-bold">Current Weather Data</p>
                <p className="font-thin mt-3">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea,
                  quo!consectetur adipisicing elit. Ea, quo!
                </p>
                <ul className="mt-2">
                    <li className="bg-gray-300 rounded-full text-[14px] pl-2 w-52"><span className="text-orange-500">Live observations & conditions</span></li>
                    <li className="bg-gray-300 rounded-full text-[14px] pl-2 w-63 mt-2"><span className="text-orange-500">Global coverage from multiple data</span></li>
                </ul>
                <div className="mt-8">
                    <button className="bg-orange-500 text-white rounded-full px-6 py-3 text-[12px]">Subscribe</button>
                </div>
              </div>
            </div>
          </li>
          <li>
            <div className="bg-white w-70 h-90 rounded-3xl">
              <div className="p-2">
                <img
                  src="https://openweathermap.org/payload/api/media/file/icon_clock.svg"
                  alt=""
                />
                <p className="mt-10 font-bold">Forecasted Weather Data</p>
                <p className="font-thin mt-3">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea,
                  quo!consectetur adipisicing elit. Ea, quo!
                </p>
                <ul className="mt-2">
                    <li className="bg-gray-300 rounded-full text-[14px] pl-2 w-52"><span className="text-orange-500">Hourly & daily forecasts</span></li>
                    <li className="bg-gray-300 rounded-full text-[14px] pl-2 w-63 mt-2"><span className="text-orange-500">Climate models for long-term</span></li>
                </ul>
                <div className="mt-8">
                    <button className="bg-orange-500 text-white rounded-full px-6 py-3 text-[12px]">Subscribe</button>
                </div>
              </div>
            </div>
          </li>
          <li>
            <div className="bg-white w-70 h-90 rounded-3xl">
              <div className="p-2">
                <img
                  src="https://openweathermap.org/payload/api/media/file/icon_clock.svg"
                  alt=""
                />
                <p className="mt-10 font-bold">Historical Weather Data</p>
                <p className="font-thin mt-3">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea,
                  quo!consectetur adipisicing elit. Ea, quo!
                </p>
                <ul className="mt-2">
                    <li className="bg-gray-300 rounded-full text-[14px] pl-2 w-52"><span className="text-orange-500">47+ years of historical data</span></li>
                    <li className="bg-gray-300 rounded-full text-[14px] pl-2 w-63 mt-2"><span className="text-orange-500">Hourly & daily archives</span></li>
                </ul>
                <div className="mt-8">
                    <button className="bg-orange-500 text-white rounded-full px-6 py-3 text-[12px]">Subscribe</button>
                </div>
              </div>
            </div>
          </li>
        </ul>

      </div>
    </div>
  );
};

export default Section;
