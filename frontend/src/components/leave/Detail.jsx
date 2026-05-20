import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Detail = () => {
  const { id } = useParams();

  const [leave, setLeave] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchLeave = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/leave/detail/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.data.success) {
          setLeave(response.data.leave);
        }
      } catch (error) {
        console.log(error);
        alert(error.response?.data?.error || "Failed to load leave");
      }
    };

    fetchLeave();
  }, [id]);

  const changeStatus = async (status) => {
    try {
      const response = await axios.put(
        `http://localhost:3000/api/leave/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        setLeave((prev) => ({
          ...prev,
          status,
        }));

        navigate("/admin-dashboard/leaves");
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.error || "Failed to update leave");
    }
  };

  if (!leave) {
    return (
      <div className="flex items-center justify-center h-96 text-gray-500">
        Loading leave details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Main Card */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="bg-red-900 px-8 py-5">
          <h2 className="text-2xl font-bold text-white">
            Leave Details
          </h2>

          <p className="text-sm text-white/70 mt-1">
            Employee leave request information and approval status
          </p>
        </div>

        {/* Content */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Profile Section */}
          <div className="flex flex-col items-center">

            <img
              src={`http://localhost:3000/${leave.employeeId?.userId?.profileImage}`}
              className="w-52 h-52 rounded-2xl object-cover border-4 border-gray-200 shadow-md"
              alt="profile"
            />

            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-gray-800">
                {leave.employeeId?.userId?.name}
              </h3>

              <p className="text-sm text-gray-500">
                Employee ID: {leave.employeeId?.employeeId}
              </p>
            </div>
          </div>

          {/* Details Section */}
          <div className="md:col-span-2">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Leave Type */}
              <div className="bg-gray-50 rounded-xl p-4 border">
                <p className="text-sm text-gray-500">Leave Type</p>
                <p className="font-semibold text-gray-800 mt-1">
                  {leave.leaveType}
                </p>
              </div>

              {/* Department */}
              <div className="bg-gray-50 rounded-xl p-4 border">
                <p className="text-sm text-gray-500">Department</p>
                <p className="font-semibold text-gray-800 mt-1">
                  {leave.employeeId?.department?.dep_name}
                </p>
              </div>

              {/* Start Date */}
              <div className="bg-gray-50 rounded-xl p-4 border">
                <p className="text-sm text-gray-500">Start Date</p>
                <p className="font-semibold text-gray-800 mt-1">
                  {new Date(leave.startDate).toLocaleDateString()}
                </p>
              </div>

              {/* End Date */}
              <div className="bg-gray-50 rounded-xl p-4 border">
                <p className="text-sm text-gray-500">End Date</p>
                <p className="font-semibold text-gray-800 mt-1">
                  {new Date(leave.endDate).toLocaleDateString()}
                </p>
              </div>

            </div>

            {/* Reason */}
            <div className="mt-5 bg-gray-50 rounded-xl p-5 border">
              <p className="text-sm text-gray-500 mb-2">
                Leave Reason
              </p>

              <p className="text-gray-700 leading-relaxed">
                {leave.reason}
              </p>
            </div>

            {/* Status */}
            <div className="mt-6">

              <p className="text-sm font-medium text-gray-600 mb-3">
                Leave Status
              </p>

              {leave.status?.toLowerCase() === "pending" ? (

                <div className="flex gap-3">

                  <button
                    className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition"
                    onClick={() => changeStatus("Approved")}
                  >
                    Approve
                  </button>

                  <button
                    className="px-5 py-2 bg-red-900 hover:bg-yellow-500 text-white rounded-xl font-medium transition"
                    onClick={() => changeStatus("Rejected")}
                  >
                    Reject
                  </button>

                </div>

              ) : (

                <div
                  className={`inline-block px-4 py-2 rounded-xl text-white font-medium
                  ${
                    leave.status === "Approved"
                      ? "bg-green-600"
                      : "bg-red-900"
                  }`}
                >
                  {leave.status}
                </div>

              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;