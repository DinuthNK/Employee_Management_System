import React, { useEffect, useState } from "react";
import { fetchDepartments, getEmployees } from "../../utils/EmployeeHelper";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Add = () => {
  const [salary, setSalary] = useState({
    employeeId: null,
    basicSalary: 0,
    allowances: 0,
    deductions: 0,
    payDate: null,
  });

  const [departments, setDepartments] = useState(null);
  const [employees, setEmployees] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const getDepartments = async () => {
      const departments = await fetchDepartments();
      setDepartments(departments);
    };
    getDepartments();
  }, []);

  const handleDepartment = async (e) => {
    const emps = await getEmployees(e.target.value);
    setEmployees(emps);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSalary((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `http://localhost:3000/api/salary/add`,
        salary,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        navigate("/admin-dashboard/employees");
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
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="bg-red-900 px-6 py-5">
          <h2 className="text-xl font-bold text-white">
            Add Salary
          </h2>
          <p className="text-sm text-white/70">
            Assign employee salary details
          </p>
        </div>

        {/* Form */}
        <div className="p-6">

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Department */}
              <div>
                <label className="text-sm text-gray-600">Department</label>
                <select
                  name="department"
                  onChange={handleDepartment}
                  className="mt-1 w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none"
                  required
                >
                  <option value="">Select Department</option>
                  {departments?.map((dep) => (
                    <option key={dep._id} value={dep._id}>
                      {dep.dep_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Employee */}
              <div>
                <label className="text-sm text-gray-600">Employee</label>
                <select
                  name="employeeId"
                  onChange={handleChange}
                  className="mt-1 w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none"
                  required
                >
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp._id} value={emp._id}>
                      {emp.employeeId}
                    </option>
                  ))}
                </select>
              </div>

              {/* Basic Salary */}
              <div>
                <label className="text-sm text-gray-600">Basic Salary</label>
                <input
                  type="number"
                  name="basicSalary"
                  onChange={handleChange}
                  placeholder="Enter basic salary"
                  className="mt-1 w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none"
                  required
                />
              </div>

              {/* Allowances */}
              <div>
                <label className="text-sm text-gray-600">Allowances</label>
                <input
                  type="number"
                  name="allowances"
                  onChange={handleChange}
                  placeholder="Enter allowances"
                  className="mt-1 w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none"
                  required
                />
              </div>

              {/* Deductions */}
              <div>
                <label className="text-sm text-gray-600">Deductions</label>
                <input
                  type="number"
                  name="deductions"
                  onChange={handleChange}
                  placeholder="Enter deductions"
                  className="mt-1 w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none"
                  required
                />
              </div>

              {/* Pay Date */}
              <div>
                <label className="text-sm text-gray-600">Pay Date</label>
                <input
                  type="date"
                  name="payDate"
                  onChange={handleChange}
                  className="mt-1 w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none"
                  required
                />
              </div>

            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full mt-6 bg-red-900 hover:bg-yellow-500 text-white font-semibold py-3 rounded-xl transition"
            >
              Add Salary
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default Add;