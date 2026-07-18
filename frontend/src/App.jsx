import React from "react";
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Roadmap from "./pages/Roadmap";
import Signup from "./pages/Signup";
import Skills from "./pages/Skills";
import TargetRole from "./pages/TargetRole";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

function Layout() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <div className={`app-shell ${isHomePage ? "app-shell--home" : ""} ${isAuthPage ? "app-shell--auth" : ""}`.trim()}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={(
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/skills"
          element={(
            <ProtectedRoute>
              <Skills />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/target-role"
          element={(
            <ProtectedRoute>
              <TargetRole />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/roadmap"
          element={(
            <ProtectedRoute>
              <Roadmap />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/profile"
          element={(
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          )}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
