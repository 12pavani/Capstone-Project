import React, { useState, useEffect } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

import Login from "./components/Login";
import HolidayList from "./components/HolidayList";
import LeaveRequest from "./components/LeaveRequest";
import LeaveHistory from "./components/LeaveHistory";
import ManagerDashboard from "./components/ManagerDashboard";
import EmployeeRegister from "./components/EmployeeRegister";
import AddHoliday from "./components/AddHoliday";
import Welcome from "./components/Welcome";
import EmployeeDetails from "./components/EmployeeDetails";

function App() {
  const [user, setUser] = useState({
    empId: null,
    role: null,
    isAuthenticated: false
  });

  useEffect(() => {
    const storedEmpId = sessionStorage.getItem("empId");
    const storedRole = sessionStorage.getItem("role");

    if (storedEmpId && storedRole) {
      setUser({
        empId: storedEmpId,
        role: storedRole,
        isAuthenticated: true
      });
    }
  }, []);

  const handleLogin = (empId, role) => {
    setUser({
      empId,
      role,
      isAuthenticated: true
    });
    sessionStorage.setItem("empId", empId);
    sessionStorage.setItem("role", role);
  };

  const handleLogout = () => {
    setUser({ empId: null, role: null, isAuthenticated: false });
    sessionStorage.clear();
  };

  const ProtectedRoute = ({ children, allowedRoles }) => {
    if (!user.isAuthenticated) return <Navigate to="/" replace />;
    if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/welcome" replace />;
    return children;
  };

  return (
    <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: '#f1f3f5' }}>
      <header className="bg-primary text-white py-3 mb-4">
        <div className="container d-flex justify-content-between align-items-center">
          <h2 className="mb-0">Leave Management System</h2>
          {user.isAuthenticated && (
            <div className="d-flex align-items-center">
              <span className="me-3">Welcome, <strong>{user.empId}</strong></span>
              <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      {user.isAuthenticated && (
        <nav className="container mb-4">
          <div className="bg-white rounded shadow-sm p-3">
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <Link to="/welcome" className="btn btn-outline-primary">Home</Link>

              {user.role === "EMPLOYEE" && (
                <>
                  <Link to="/holidays" className="btn btn-outline-info">Holidays</Link>
                  <Link to="/apply-leave" className="btn btn-outline-success">Apply Leave</Link>
                  <Link to="/leave-history" className="btn btn-outline-warning">Leave History</Link>
                </>
              )}

              {user.role === "MANAGER" && (
                <>
                  <Link to="/manager" className="btn btn-outline-danger">Manage Requests</Link>
                  <Link to="/add-holiday" className="btn btn-outline-info">Add Holiday</Link>
                  <Link to="/register" className="btn btn-outline-secondary">Register Employee</Link>
                  <Link to="/employee-details" className="btn btn-outline-primary">Employee Details</Link>
                </>
              )}
            </div>
          </div>
        </nav>
      )}

      <main className="container flex-grow-1">
        <div className="bg-white rounded shadow-sm p-4 mb-4">
          <Routes>
            <Route path="/" element={user.isAuthenticated ? <Navigate to="/welcome" replace /> : <Login onLogin={handleLogin} />} />
            <Route path="/welcome" element={<ProtectedRoute><Welcome user={user} /></ProtectedRoute>} />
            <Route path="/holidays" element={<ProtectedRoute allowedRoles={["EMPLOYEE"]}><HolidayList /></ProtectedRoute>} />
            <Route path="/apply-leave" element={<ProtectedRoute allowedRoles={["EMPLOYEE"]}><LeaveRequest empId={user.empId} /></ProtectedRoute>} />
            <Route path="/leave-history" element={<ProtectedRoute allowedRoles={["EMPLOYEE"]}><LeaveHistory empId={user.empId} /></ProtectedRoute>} />
            <Route path="/manager" element={<ProtectedRoute allowedRoles={["MANAGER"]}><ManagerDashboard managerId={user.empId} /></ProtectedRoute>} />
            <Route path="/add-holiday" element={<ProtectedRoute allowedRoles={["MANAGER"]}><AddHoliday /></ProtectedRoute>} />
            <Route path="/register" element={<ProtectedRoute allowedRoles={["MANAGER"]}><EmployeeRegister /></ProtectedRoute>} />
            <Route path="/employee-details" element={<ProtectedRoute allowedRoles={["MANAGER"]}><EmployeeDetails /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>

      <footer className="bg-light py-3 mt-auto">
        <div className="text-center text-muted">
          <small>© 2025 Leave Management System. All rights reserved.</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
