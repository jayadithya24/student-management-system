import { useState } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";

function Login() {
  const [form, setForm] = useState({ email: "", password: "", isAdmin: false });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    alert(data.message);

    if (data.message.startsWith("Welcome")) {
      localStorage.setItem(
        "user",
        JSON.stringify({ email: form.email, isAdmin: form.isAdmin })
      );

      if (form.isAdmin) navigate("/admin-panel");
      else navigate("/student-panel");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md transition-transform transform hover:scale-105"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Welcome Back</h2>
        
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
            required
          />
        </div>

        <div className="flex items-center mb-6">
          <input 
            type="checkbox" 
            name="isAdmin" 
            onChange={handleChange} 
            className="mr-2 w-4 h-4 text-purple-600 accent-purple-600 rounded focus:ring-0"
          />
          <label className="text-gray-700 font-medium">Login as Admin</label>
        </div>

        <button 
          type="submit" 
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg shadow-lg transition duration-300"
        >
          Login
        </button>

        <p className="text-center text-gray-500 mt-6">
          Don't have an account?{" "}
          <span 
            onClick={() => navigate("/signup")} 
            className="text-purple-600 font-semibold cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
