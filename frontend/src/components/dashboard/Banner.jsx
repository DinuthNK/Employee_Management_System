import React from "react";
import logo from "../../images/logo.png"; 

const Banner = () => {
  return (
    <div className="flex items-center justify-between h-20 bg-white-900 px-5 shadow-md text-white">

      
      <div className="flex items-center gap-3">

        <img
          src={logo}
          alt="Logo"
          className="h-12 w-auto object-contain"
        />

        <p>Welcome</p>
      </div>

    </div>
  );
};

export default Banner;