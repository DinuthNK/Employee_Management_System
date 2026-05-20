import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import { columns, DepartmentButtons } from "../../utils/DepartmentHelper";
import axios from "axios";

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [depLoading, setDepLoading] = useState(false);
  const [filteredDepartments, setFilteredDepartments] = useState([]);

  const onDepartmentDelete = () => {
    fetchDepartments();
  };

  const fetchDepartments = async () => {
    setDepLoading(true);

    try {
      const response = await axios.get(
        "http://localhost:3000/api/department",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        let sno = 1;

        const data = response.data.departments.map((dep) => ({
          _id: dep._id,
          sno: sno++,
          dep_name: dep.dep_name,
          action: (
            <DepartmentButtons
              Id={dep._id}
              onDepartmentDelete={onDepartmentDelete}
            />
          ),
        }));

        setDepartments(data);
        setFilteredDepartments(data);
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    } finally {
      setDepLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const filterDepartments = (e) => {
    const records = departments.filter((dep) =>
      dep.dep_name.toLowerCase().includes(e.target.value.toLowerCase())
    );

    setFilteredDepartments(records);
  };

  return (
    <>
      {depLoading ? (
        <div className="flex items-center justify-center h-96 text-gray-500">
          Loading departments...
        </div>
      ) : (
        <div className="p-6 bg-gray-100 min-h-screen">

          
          <div className="text-center mb-6">
            <h3 className="text-3xl font-bold text-gray-800">
              Manage Departments
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              View, search and manage department records
            </p>
          </div>

          
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">

            <input
              type="text"
              placeholder="Search by department name..."
              className="px-4 py-2 border border-gray-300 rounded-xl w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-teal-500"
              onChange={filterDepartments}
            />

            <Link
              to="/admin-dashboard/add-department"
              className="px-5 py-2 bg-red-900 hover:bg-yellow-500 text-white rounded-xl font-medium transition duration-200 text-center"
            >
              Add New Department
            </Link>

          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">

            <DataTable
              columns={columns}
              data={filteredDepartments}
              pagination
              highlightOnHover
              striped
            />

          </div>
        </div>
      )}
    </>
  );
};

export default DepartmentList;