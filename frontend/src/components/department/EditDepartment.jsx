import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditDepartment = () => {
  const { id } = useParams();

  const [department, setDepartment] = useState([]);
  const [depLoading, setDepLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDepartments = async () => {
      setDepLoading(true);

      try {
        const response = await axios.get(
          `http://localhost:3000/api/department/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.data.success) {
          setDepartment(response.data.department);
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      } finally {
        setDepLoading(false);
      }
    };

    fetchDepartments();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDepartment({
      ...department,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `http://localhost:3000/api/department/${id}`,
        department,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        navigate("/admin-dashboard/departments");
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    }
  };

  return (
    <>
      {depLoading ? (
        <div className="flex items-center justify-center h-96 text-gray-500">
          Loading department...
        </div>
      ) : (
        <div className="min-h-screen bg-gray-100 p-6">

          {/* Card */}
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">

            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Edit Department
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Update department information and description
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>

              {/* Department Name */}
              <div>
                <label
                  htmlFor="dep_name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Department Name
                </label>

                <input
                  type="text"
                  name="dep_name"
                  value={department.dep_name}
                  onChange={handleChange}
                  placeholder="Department Name"
                  className="mt-1 w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>

              
              <div className="mt-5">
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700"
                >
                  Description
                </label>

                <textarea
                  name="description"
                  value={department.description}
                  onChange={handleChange}
                  placeholder="Description"
                  rows="5"
                  className="mt-1 w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-8 bg-red-900 hover:bg-yellow-500 text-white font-semibold py-3 rounded-xl transition duration-200"
              >
                Update Department
              </button>

            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default EditDepartment;