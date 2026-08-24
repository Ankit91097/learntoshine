import React from "react";
import { Routes, Route } from "react-router";
import PublicRoute from "../components/guards/PublicRoute";
import ProtectedRoute from "../components/guards/ProtectedRoute";
import Home from "../pages/home/Home";
import PasswordResetSuccess from "../pages/password-reset-success/PasswordResetSuccess";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/password-reset-success" element={<PasswordResetSuccess />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}></Route>

      {/* Fallback / 404 Route */}
      <Route path="*" element={<div>Page Not Found</div>} />
    </Routes>
  );
};

export default AppRoutes;
