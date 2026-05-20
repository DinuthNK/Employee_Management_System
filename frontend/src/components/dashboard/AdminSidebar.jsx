import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaBuilding,
  FaCalendarAlt,
  FaCogs,
  FaMoneyBillWave,
  FaRegCalendarAlt,
  FaTachometerAlt,
  FaUsers,
} from "react-icons/fa";
import { AiOutlineFileText } from "react-icons/ai";

const AdminSidebar = () => {
  return (
    <div className="bg-gray-900 text-white h-screen fixed left-0 top-0 bottom-0 w-64 shadow-2xl">

      <div className="h-14 border-b border-gray-800 flex items-center px-4">
        <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
        <p className="ml-3 text-xs text-gray-400 tracking-widest">
          ADMIN
        </p>
      </div>

      
      <div className="px-3 py-4 space-y-1">

        <NavLink
          to="/admin-dashboard"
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
          to="/admin-dashboard/employees"
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <FaUsers />
          <span>Employee</span>
        </NavLink>

        <NavLink
          to="/admin-dashboard/departments"
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <FaBuilding />
          <span>Department</span>
        </NavLink>

        <NavLink
          to="/admin-dashboard/leaves"
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <FaCalendarAlt />
          <span>Leave</span>
        </NavLink>

        <NavLink
          to="/admin-dashboard/salary/add"
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <FaMoneyBillWave />
          <span>Salary</span>
        </NavLink>

        <NavLink
          to="/admin-dashboard/attendance"
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <FaRegCalendarAlt />
          <span>Attendance</span>
        </NavLink>

        <NavLink
          to="/admin-dashboard/attendance-report"
          className={({ isActive }) =>
            `${isActive ? "bg-yellow-500 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}
            flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all`
          }
        >
          <AiOutlineFileText />
          <span>Attendance Report</span>
        </NavLink>

        <NavLink
          to="/admin-dashboard/setting"
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-all"
        >
          <FaCogs />
          <span>Settings</span>
        </NavLink>

      </div>
    </div>
  );
};

export default AdminSidebar;