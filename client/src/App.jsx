import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import React from "react";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import StudentPanel from "./pages/StudentPanel.jsx";

function AA() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/student-panel" element={<StudentPanel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AA;
