import React, { useEffect, useState } from "react";
import SummaryCard from "./SummaryCard";
import {
  FaBuilding,
  FaCheckCircle,
  FaFileAlt,
  FaHourglassHalf,
  FaMoneyBillWave,
  FaTimesCircle,
  FaUsers,
} from "react-icons/fa";
import axios from "axios";

const AdminSummary = () => {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/dashboard/summary",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        setSummary(res.data);
      } catch (error) {
        console.log(error.message);
        if (error.response) {
          alert(error.response.data.error);
        }
      }
    };

    fetchSummary();
  }, []);

  if (!summary) {
    return (
      <div className="flex items-center justify-center h-96 text-gray-500">
        Loading dashboard data...
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-3xl font-bold text-gray-800">
          Dashboard Overview
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Summary of employees, departments, salary and leave activity
        </p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="rounded-2xl">
          <SummaryCard
            icon={<FaUsers />}
            text="Total Employees"
            number={summary.totalEmployees}
            color="bg-teal-600"
          />
        </div>

        <div className="rounded-2xl">
          <SummaryCard
            icon={<FaBuilding />}
            text="Total Departments"
            number={summary.totalDepartments}
            color="bg-yellow-600"
          />
        </div>

        <div className="rounded-2xl">
          <SummaryCard
            icon={<FaMoneyBillWave />}
            text="Monthly Salary"
            number={`$${summary.totalSalary}`}
            color="bg-red-600"
          />
        </div>

      </div>

      {/* Leave Section */}
      <div className="mt-10">

        <div className="mb-4">
          <h4 className="text-2xl font-bold text-gray-800">
            Leave Analytics
          </h4>
          <p className="text-sm text-gray-500">
            Track employee leave status in real time
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="rounded-2xl">
            <SummaryCard
              icon={<FaFileAlt />}
              text="Leave Applied"
              number={summary.leaveSummary.appliedFor}
              color="bg-teal-600"
            />
          </div>

          <div className="rounded-2xl">
            <SummaryCard
              icon={<FaCheckCircle />}
              text="Approved"
              number={summary.leaveSummary.approved}
              color="bg-green-600"
            />
          </div>

          <div className="rounded-2xl">
            <SummaryCard
              icon={<FaHourglassHalf />}
              text="Pending"
              number={summary.leaveSummary.pending}
              color="bg-yellow-600"
            />
          </div>

          <div className="rounded-2xl">
            <SummaryCard
              icon={<FaTimesCircle />}
              text="Rejected"
              number={summary.leaveSummary.rejected}
              color="bg-red-600"
            />
          </div>

        </div>
      </div>

    </div>
  );
};

export default AdminSummary;