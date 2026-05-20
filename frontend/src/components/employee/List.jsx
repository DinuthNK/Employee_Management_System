import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { columns, EmployeeButtons } from "../../utils/EmployeeHelper";
import DataTable from "react-data-table-component";
import axios from "axios";

const List = () => {
  const [employees, setEmployees] = useState([]);
  const [empLoading, setEmpLoading] = useState(false);
  const [filteredEmployee, setFilteredEmployees] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      setEmpLoading(true);

      try {
        const response = await axios.get(
          "http://localhost:3000/api/employee",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.data.success) {
          let sno = 1;

          const data = response.data.employees.map((emp) => ({
            _id: emp._id,
            sno: sno++,
            dep_name: emp.department.dep_name,
            name: emp.userId.name,
            dob: new Date(emp.dob).toLocaleDateString(),
            profileImage: (
              <img
                width={40}
                className="rounded-full border border-gray-300"
                src={`http://localhost:3000/${emp.userId.profileImage}`}
                alt="profile"
              />
            ),
            action: <EmployeeButtons Id={emp._id} />,
          }));

          setEmployees(data);
          setFilteredEmployees(data);
        }
      } catch (error) {
        console.log(error.message);

        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      } finally {
        setEmpLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const handleFilter = (e) => {
    const records = employees.filter((emp) =>
      emp.name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setFilteredEmployees(records);
  };

  if (!filteredEmployee) {
    return (
      <div className="flex items-center justify-center h-96 text-gray-500">
        Loading employees...
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-3xl font-bold text-gray-800">
          Manage Employees
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          View, search and manage all employee records
        </p>
      </div>

      {/* Search + Button Row */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">

        <input
          type="text"
          placeholder="Search by name..."
          className="px-4 py-2 border border-gray-300 rounded-lg w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-teal-500"
          onChange={handleFilter}
        />

        <Link
          to="/admin-dashboard/add-employee"
          className="px-5 py-2 bg-red-900 hover:bg-yellow-500 text-white rounded-lg font-medium transition duration-200 text-center"
        >
          Add New Employee
        </Link>

      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <DataTable
          columns={columns}
          data={filteredEmployee}
          pagination
          highlightOnHover
          striped
        />
      </div>

    </div>
  );
};

export default List;