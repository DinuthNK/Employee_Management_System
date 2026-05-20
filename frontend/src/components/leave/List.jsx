import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/authContext";

const List = () => {
  const [leaves, setLeaves] = useState(null);
  const { id } = useParams();
  const { user } = useAuth();

  let sno = 1;

  const fetchLeaves = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/api/leave/${id}/${user.role}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        setLeaves(response.data.leaves);
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.message);
      }
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  if (!leaves) {
    return (
      <div className="flex items-center justify-center h-96 text-gray-500">
        Loading leaves...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-3xl font-bold text-gray-800">
          Manage Leaves
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          View and track all leave requests
        </p>
      </div>

      {/* Top bar */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">

        <input
          type="text"
          placeholder="Search by leave type..."
          className="px-4 py-2 border border-gray-300 rounded-xl w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        {user.role === "employee" && (
          <Link
            to="/employee-dashboard/add-leave"
            className="px-5 py-2 bg-red-900 hover:bg-yellow-500 text-white rounded-xl font-medium transition text-center"
          >
            Add New Leave
          </Link>
        )}

      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">

        <table className="w-full text-sm text-left">

          <thead className="bg-red-900 text-white uppercase text-xs">
            <tr>
              <th className="px-6 py-4">SNO</th>
              <th className="px-6 py-4">Leave Type</th>
              <th className="px-6 py-4">From</th>
              <th className="px-6 py-4">To</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((leave, index) => (
              <tr
                key={leave._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium text-gray-700">
                  {index + 1}
                </td>

                <td className="px-6 py-4 text-gray-700">
                  {leave.leaveType}
                </td>

                <td className="px-6 py-4 text-gray-700">
                  {new Date(leave.startDate).toLocaleDateString()}
                </td>

                <td className="px-6 py-4 text-gray-700">
                  {new Date(leave.endDate).toLocaleDateString()}
                </td>

                <td className="px-6 py-4 text-gray-700">
                  {leave.reason}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-white text-xs font-medium
                    ${
                      leave.status === "Approved"
                        ? "bg-green-600"
                        : leave.status === "Rejected"
                        ? "bg-red-900"
                        : "bg-yellow-500"
                    }`}
                  >
                    {leave.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
};

export default List;