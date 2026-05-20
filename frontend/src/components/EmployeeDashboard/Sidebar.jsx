import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaBuilding,
  FaCalendarAlt,
  FaCogs,
  FaRegCalendarAlt,
  FaTachometerAlt,
  FaUsers,
} from "react-icons/fa";
import { useAuth } from "../../context/authContext";

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gray-900 text-white h-screen fixed left-0 top-0 bottom-0 w-64 shadow-2xl">

      {/* Header */}
      <div className="h-14 border-b border-gray-800 flex items-center px-4">
        <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
        <p className="ml-3 text-xs text-gray-400 tracking-widest">
          EMPLOYEE
        </p>
      </div>

      {/* Menu */}
      <div className="px-3 py-4 space-y-1">

        <NavLink
          to="/employee-dashboard"
          end
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to={`/employee-dashboard/profile/${user._id}`}
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <FaUsers />
          <span>My Profile</span>
        </NavLink>

        <NavLink
          to={`/employee-dashboard/leaves/${user._id}`}
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <FaBuilding />
          <span>Leaves</span>
        </NavLink>

        <NavLink
          to={`/employee-dashboard/salary/${user._id}`}
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <FaCalendarAlt />
          <span>Salary</span>
        </NavLink>

        <NavLink
          to="/employee-dashboard/setting"
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-all"
        >
          <FaCogs />
          <span>Settings</span>
        </NavLink>

      </div>
    </div>
  );
};

export default Sidebar;