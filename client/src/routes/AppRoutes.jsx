import { Routes, Route } from "react-router-dom";

import PrivateRoute from "./PrivateRoute";

import MainLayout from "../layouts/MainLayout";

import LoginPage from "../pages/LoginPage";

import RegisterPage from "../pages/RegisterPage";

import DashboardPage from "../pages/DashboardPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route path="/register" element={<RegisterPage />} />

      <Route
        element={
          <PrivateRoute>
            <MainLayout />
          </PrivateRoute>
        }
      >
        <Route path="/" element={<DashboardPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
