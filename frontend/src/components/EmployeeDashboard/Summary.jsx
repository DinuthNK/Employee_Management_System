import React from "react";
import { FaUser } from "react-icons/fa";
import { useAuth } from "../../context/authContext";

const SummaryCard = () => {
  const { user } = useAuth();

  return (
    <div className="p-6">
      <div className="flex items-center bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all">

        
        <div className="flex items-center justify-center bg-teal-600 text-white w-16 h-16">
          <FaUser className="text-xl" />
        </div>

      
        <div className="px-5 py-3 flex-1">
          <p className="text-sm text-gray-500">Welcome back</p>

          <p className="text-lg font-bold text-gray-800 truncate">
            {user.name}
          </p>

          <p className="text-xs text-gray-400 mt-1">
            Employee Dashboard Access
          </p>
        </div>

      </div>
    </div>
  );
};

export default SummaryCard;