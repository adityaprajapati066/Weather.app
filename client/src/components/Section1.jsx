import React from "react";
import weather from "../assets/weather.jpg";
import build from "../assets/build.jpg";
import seep from "../assets/seep.jpg";
import { Link } from "react-router-dom";

const Section1 = () => {
  return (
    <section className="bg-pink-50 h-500 -mt-270">
      <div className="h-64 flex items-center justify-center text-center">
        <h1 className="text-5xl w-150 md:text-6xl font-bold leading-tight">
          <span>How to work with openWeather</span>
        </h1>
      </div>
      <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-2">
        <div className=" rounded-2xl shadow-lg">
          <h2
            className="h-100"
            style={{ backgroundImage: `url(${weather})` }}
          ></h2>
        </div>
        <div className="bg-pink-100 pl-20 pt-15">
          <h1 className="text-2xl font-bold mb-3">
            Weather APIs{" "}
            <span className="text-orange-500">
              for developers and businesses
            </span>
          </h1>
          <p>
            Access reliable global weather data through clear documentation,
            quickstart examples, and flexible self-service plans. Integrate
            current, forecast, and historical data into your products and
            workflows in minutes
          </p>
          <button className="bg-orange-500 text-white text-sm p-3 rounded-2xl mt-17">
            Getting Started
          </button>
        </div>
        <div className="max-w-6xl w-278 h-100 mx-auto grid grid-cols-1 md:grid-cols-2">
          <div className="bg-pink-100 pl-20 pt-15">
            <h1 className="text-2xl font-bold mb-3">Enterprise Service</h1>
            <p className="w-100">
              Enterprise-grade weather services for organisations with
              operational and business-critical needs. Access contractual
              delivery, broader licensing, onboarding support, and account
              coordination to strengthen planning, continuity, and
              decision-making at scale
            </p>
            <button className="bg-orange-500 text-white text-sm p-3 rounded-2xl mt-17">
              Explore Enterprise Service
            </button>
          </div>
          <div>
            <h1
              className="h-100"
              style={{ backgroundImage: `url(${build})` }}
            ></h1>
          </div>
          <div className="max-w-6xl w-278 h-100 mx-auto grid grid-cols-1 md:grid-cols-2">
            <div className=" rounded-2xl shadow-lg">
              <h2
                className="h-100"
                style={{ backgroundImage: `url(${seep})` }}
              ></h2>
            </div>
            <div className="bg-pink-100 pl-20 pt-15">
              <h1 className="text-2xl font-bold mb-3">Industry Solutions</h1>
              <p className="w-100">
                Industry-focused weather solutions for organisations managing
                complex operational and sector-specific risks. Access tailored
                services, analytics, weather stations and sensors, and expert
                support to improve resilience, planning, asset protection, and
                decision-making across critical environments.
              </p>
              <button className="bg-orange-500 text-white text-sm p-3 rounded-2xl mt-17">
                Explore Industry Solutions
              </button>
            </div>
          </div>
        </div>
      </div>
      

      <main className="bg-black h-200 mt-120 text-white">
        <div className="flex justify-center">
         <h2 className=" text-4xl pt-20 w-120 text-center font-bold">Build smarter, plan better with the <span className="text-orange-500">world’s most flexible</span> weather data platform</h2>
        </div>
        <div className="text-center mt-10">
            <p>
Build smarter, plan better with the world’s most flexible weather data platform
            </p>
         <div className="mt-8" >
            <button  className="bg-orange-500 rounded-full p-4"><Link to="https://home.openweathermap.org/">Get API Key</Link></button>
            <button className="ml-5 border hover:bg-gray-500 rounded-full p-4"><Link to="https://openweathermap.org/api/one-call-4?collection=one_call_apii">Export API Doce</Link></button>
         </div>
        </div>

        <div className="ml-35 mt-10 ">
            <ul className="grid grid-cols-4">
                <li className="font-bold">Products</li>
                <li className="font-bold">Subscription</li>
                <li className="font-bold">Technologies</li>
                <li className="font-bold">Offices</li>
                <li className="hover:underline mt-2 text-sm text-gray-400">Current and Forecast APIs</li>
                <li className="hover:underline mt-2 text-sm text-gray-400">How to start</li>
                <li className="hover:underline mt-2 text-sm text-gray-400">Our Technology</li>
                <li className="mt-2 font-bold">London, UK</li>
                <li className="hover:underline mt-2 text-sm text-gray-400">Historical Weather Data</li>
                <li className="hover:underline mt-2 text-sm text-gray-400">Pricing</li>
                <li className="hover:underline mt-2 text-sm text-gray-400">Accuracy and quality of weather data</li>
                <li className="text-xs text-gray-400">The Gherkin, 30 St Mary`s Axe,  The City Of London, London EC3A 8BF, United Kingdom</li>
                <li className="hover:underline mt-2 text-sm text-gray-400">Weather Map</li>
                <li className="hover:underline mt-2 text-sm text-gray-400">Subscribe for free</li>
                <li className="hover:underline mt-2 text-sm text-gray-400">Connect your weather station</li>
                <li className="mt-5 font-bold">Paposh,Cyprus</li>
                <li className="hover:underline text-sm text-gray-400">weather Dashboard</li>
                <li className="hover:underline text-sm text-gray-400">FAQ</li>
                <li></li>
                <li className="text-xs text-gray-400">Gladstonos 12-14, Office 1 Hugge Space, Paphos 8046, Cyprus</li>
            </ul>
            
        </div>
         <hr className="mt-20" />
         <div className="text-sm flex">
            <div className="p-10 ">
            <p>Supplier of Achilles UVDB community</p>
            <p>© 2012 - 2026 OpenWeather ® All rights reserved</p>
            </div>
             <div className="flex justify-end gap-5 ml-50 p-12 text-gray-400">
                <p className="hover:underline">Terms and Conditions of sale</p>
                <p className="hover:underline">Website terms and conditions</p>
                <p className="hover:underline">Privacy Policy</p>
             </div>
         </div>
      </main>
      
    </section>
    
  );
};

export default Section1;
