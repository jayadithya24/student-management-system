import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StudentPanel() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const loggedUser = JSON.parse(localStorage.getItem("user"));

  // Fetch students from backend
  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/students");
    const data = await res.json();

    // Ensure logged-in student is visible even if DB was empty
    if (loggedUser && !loggedUser.isAdmin) { 
      const exists = data.find((s) => s.email === loggedUser.email);
      if (!exists) {
        data.push({ name: loggedUser.email, email: loggedUser.email });
      }
    }

    setStudents(data);
  };

  useEffect(() => {
    fetchStudents(); // initial fetch

    // Poll every 5 seconds to keep data updated
    const interval = setInterval(fetchStudents, 5000);

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold text-gray-800">Student Panel</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow transition"
        >
          Logout
        </button>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
              >
                Email
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.map((s, index) => (
              <tr
                key={index}
                className="hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4 text-gray-800">{s.name || s.email}</td>
                <td className="px-6 py-4 text-gray-800">{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentPanel;
