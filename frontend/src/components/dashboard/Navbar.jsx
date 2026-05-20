import React from "react";
import { useAuth } from "../../context/authContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="flex items-center justify-between h-14 bg-red-900 px-6 shadow-md text-white">

    <div className="flex flex-col leading-tight">


  <p className="text-xs text-white/70">
    External Degrees and Extension Courses Unit
  </p>

  <p className="text-sm font-bold text-white tracking-wide">
    Employee Management System
  </p>

</div>

      <div className="flex items-center gap-5">

  
        <div className="text-right leading-tight">
          <p className="text-xs text-white/70">Welcome</p>
          <p className="text-sm font-semibold text-white">
            {user.name}
          </p>
        </div>

    
        <button
          onClick={logout}
          className="px-4 py-1.5 border border-white/30 hover:bg-red-800 rounded-md text-sm font-medium transition"
        >
          Logout
        </button>

      </div>

    </div>
  );
};

export default Navbar;