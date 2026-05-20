import React, { useState } from "react";
import { useAuth } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Add = () => {
  const { user } = useAuth();

  const [leave, setLeave] = useState({
    userId: user._id,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLeave((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `http://localhost:3000/api/leave/add`,
        leave,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        navigate(`/employee-dashboard/leaves/${user._id}`);
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Request for Leave
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Submit your leave request and provide leave details
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>

          <div className="space-y-5">

            {/* Leave Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Leave Type
              </label>

              <select
                name="leaveType"
                onChange={handleChange}
                className="mt-1 w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select Leave Type</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Casual Leave">Casual Leave</option>
                <option value="Annual Leave">Annual Leave</option>
              </select>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* From Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  From Date
                </label>

                <input
                  type="date"
                  name="startDate"
                  onChange={handleChange}
                  className="mt-1 w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>

              {/* To Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  To Date
                </label>

                <input
                  type="date"
                  name="endDate"
                  onChange={handleChange}
                  className="mt-1 w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                name="reason"
                placeholder="Enter your reason for leave..."
                onChange={handleChange}
                rows="5"
                className="mt-1 w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              ></textarea>
            </div>

          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full mt-8 bg-red-900 hover:bg-yellow-500 text-white font-semibold py-3 rounded-xl transition duration-200"
          >
            Submit Leave Request
          </button>

        </form>
      </div>
    </div>
  );
};

export default Add;