import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

const Navbar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <nav className="bg-blue-500 text-white p-4 fixed top-0 right-0 left-0 z-1000 backdrop-blur-md shadow-lg">
        <div className="flex justify-between items-center">
          <h4><img src="https://home.openweathermap.org/assets/logo_white-12c4f864cc825cfead13b43f6fdae14172bb7848529cb9f48374b9ebb0e9f061.png" width={120} alt="pic"/></h4>
           <div className="flex gap-10 text-center ml-20">
            <form action="https://openweathermap.org/find" method="Get" className="flex items-center border rounded p-1 gap-2">
             <Search size={18} className="text-white" />   
             <input type="text" placeholder="Enter City Name" name="City" className="outline-none"/>
                
            </form>
           <ul className="flex gap-5 text-2xl">
            <li className=" hover:text-orange-300"><Link to="https://openweathermap.org/guide">API</Link></li>
            <li className=" hover:text-orange-300"><Link to="https://openweathermap.org/guide">Guide</Link></li>
            <li className=" hover:text-orange-300"><Link to="https://openweathermap.org/weather-dashboard">Dashboard</Link></li>
            <li className=" hover:text-orange-300"><Link to="https://openweathermap.org/weathermap">Map</Link></li>
            <li className=" hover:text-orange-300"><Link to="/marketplace">Marketplace</Link></li>
           </ul>
           </div>
          <div className="text-right text-shadow-white underline">
            <p className="text-lg font-semibold">{time.toLocaleTimeString()}</p>
            <p className="text-sm">{time.toLocaleDateString()}</p>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
