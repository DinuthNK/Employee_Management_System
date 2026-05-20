import axios from "axios";
import React, { useState } from "react";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import login_logo from "../images/login_logo.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        { email, password }
      );

      if (response.data.success) {
        login(response.data.user);
        localStorage.setItem("token", response.data.token);

        if (response.data.user.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/employee-dashboard");
        }
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        setError(error.response.data.error);
      } else {
        setError("Server Error");
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white ">
<h4 className="font-pacific text-1xl text-Black ">
  External Degrees and Extension Courses Unit - University of Sri Jayewardenepura </h4>
      {/* Title */}
      <h2 className="font-pacific text-2xl text-Black font-bold mb-8">
        Employee Management System
      </h2>

      {/* Login Card */}
      <div className="border shadow-2xl p-8 w-80 bg-white rounded-2xl">

        <div className="flex justify-center mb-4">
          <div className="h-12 w-12 rounded-full bg-gradient-to-r from-red-600 to-yellow-500 flex items-center justify-center text-white font-bold shadow-md">
             <img
                      src={login_logo}
                      alt="Logo"
                      className="h-12 w-auto object-contain"
                    />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-1 text-center text-red-900">
          Login
        </h2>

        <p className="text-sm text-gray-500 text-center mb-4">
          Access your dashboard
        </p>

        {error && (
          <p className="text-red-500 bg-red-50 p-2 rounded mb-3 text-sm text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 text-sm mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700 text-sm mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="*****"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Remember + Forgot */}
          <div className="mb-4 flex items-center justify-between">
            <label className="inline-flex items-center text-sm text-gray-700">
              <input type="checkbox" className="accent-red-600" />
              <span className="ml-2">Remember me</span>
            </label>

            <a href="#" className="text-blue-600 text-sm hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Button */}
          <div className="mb-2">
            <button
              type="submit"
              className="w-full bg-red-900 hover:bg-red-700 text-white py-2 rounded-lg font-semibold shadow-md transition"
            >
              Login
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Login;