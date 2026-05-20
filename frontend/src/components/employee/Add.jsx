import React, { useEffect, useState } from "react";
import { fetchDepartments } from "../../utils/EmployeeHelper";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Add = () => {
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const getDepartments = async () => {
      const departments = await fetchDepartments();
      setDepartments(departments);
    };
    getDepartments();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataObj = new FormData();
    Object.keys(formData).forEach((key) => {
      formDataObj.append(key, formData[key]);
    });

    try {
      const response = await axios.post(
        "http://localhost:3000/api/employee/add",
        formDataObj,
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

      {/* Card Wrapper */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Add New Employee
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* INPUT FIELDS */}
            {[
              { label: "Name", name: "name", type: "text", placeholder: "Insert Name" },
              { label: "Email", name: "email", type: "email", placeholder: "Insert Email" },
              { label: "Employee ID", name: "employeeId", type: "text", placeholder: "Employee ID" },
              { label: "Date of Birth", name: "dob", type: "date" },
              { label: "Designation", name: "designation", type: "text", placeholder: "Designation" },
              { label: "Salary", name: "salary", type: "number", placeholder: "Salary" },
              { label: "Password", name: "password", type: "password", placeholder: "******" },
            ].map((field, i) => (
              <div key={i}>
                <label className="block text-sm font-medium text-gray-700">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  onChange={handleChange}
                  className="mt-1 w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>
            ))}

      
            <div>
              <label className="block text-sm font-medium text-gray-700">Gender</label>
              <select
                name="gender"
                onChange={handleChange}
                className="mt-1 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

          
            <div>
              <label className="block text-sm font-medium text-gray-700">Marital Status</label>
              <select
                name="maritalStatus"
                onChange={handleChange}
                className="mt-1 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select Status</option>
                <option value="single">Single</option>
                <option value="married">Married</option>
              </select>
            </div>

      
            <div>
              <label className="block text-sm font-medium text-gray-700">Department</label>
              <select
                name="department"
                onChange={handleChange}
                className="mt-1 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select Department</option>
                {departments.map((dep) => (
                  <option key={dep._id} value={dep._id}>
                    {dep.dep_name}
                  </option>
                ))}
              </select>
            </div>

    
            <div>
              <label className="block text-sm font-medium text-gray-700">Role</label>
              <select
                name="role"
                onChange={handleChange}
                className="mt-1 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="employee">Employee</option>
              </select>
            </div>

          
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Upload Image
              </label>
              <input
                type="file"
                name="image"
                onChange={handleChange}
                accept="image/*"
                className="mt-1 w-full p-2 border border-gray-300 rounded-lg bg-white"
              />
            </div>

          </div>

          
          <button
            type="submit"
            className="w-full mt-8 bg-red-800 hover:bg-yellow-500 text-white font-semibold py-3 rounded-xl transition duration-200"
          >
            Add Employee
          </button>

        </form>
      </div>
    </div>
  );
};

export default Add;