import React, { useState, useEffect } from "react";

function Welcome({ user }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good Morning");
    } else if (hour < 17) {
      setGreeting("Good Afternoon");
    } else {
      setGreeting("Good Evening");
    }

    return () => clearInterval(timer);
  }, []);

  if (!user || !user.isAuthenticated) {
    return (
      <div className="text-center py-5">
        <div className="alert alert-warning">
          <h4 className="alert-heading">
            <i className="fas fa-exclamation-triangle"></i> Access Required
          </h4>
          <p>Please login to access the system.</p>
        </div>
      </div>
    );
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRoleIcon = (role) => {
    return role === "MANAGER" ? "fas fa-user-tie" : "fas fa-user";
  };

  const getRoleColor = (role) => {
    return role === "MANAGER" ? "text-danger" : "text-primary";
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="text-center mb-5">
            <div className="mb-4">
              <div className={`display-1 ${getRoleColor(user.role)}`}>
                <i className={getRoleIcon(user.role)}></i>
              </div>
              <h1 className="display-4 mb-3">
                {greeting}, {user.role === "MANAGER" ? "Manager" : "Employee"}! 👋
              </h1>
              <p className="lead text-muted">
                Welcome to the Leave Management System
              </p>
            </div>
            
            <div className="row justify-content-center mb-4">
              <div className="col-md-6">
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="row align-items-center">
                      <div className="col-md-4">
                        <div className={`text-center ${getRoleColor(user.role)}`}>
                          <i className={`${getRoleIcon(user.role)} fa-3x`}></i>
                          <div className="mt-2">
                            <span className="badge bg-primary fs-6">
                              {user.role}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-8">
                        <div className="text-start">
                          <h5 className="card-title mb-3">Your Details</h5>
                          <p className="card-text">
                            <strong>
                              <i className="fas fa-id-badge me-2 text-primary"></i>
                              Employee ID:
                            </strong>
                            <span className="ms-2 badge bg-light text-dark">
                              {user.empId}
                            </span>
                          </p>
                          <p className="card-text">
                            <strong>
                              <i className="fas fa-calendar me-2 text-success"></i>
                              Today:
                            </strong>
                            <span className="ms-2">{formatDate(currentTime)}</span>
                          </p>
                          <p className="card-text">
                            <strong>
                              <i className="fas fa-clock me-2 text-warning"></i>
                              Current Time:
                            </strong>
                            <span className="ms-2 font-monospace">
                              {formatTime(currentTime)}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="row">
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-header bg-primary text-white">
                  <h5 className="mb-0">
                    <i className="fas fa-rocket me-2"></i>
                    Quick Actions
                  </h5>
                </div>
                <div className="card-body">
                  {user.role === "EMPLOYEE" ? (
                    <div className="d-grid gap-2">
                      <a href="/apply-leave" className="btn btn-success btn-lg">
                        <i className="fas fa-plus me-2"></i>
                        Apply for Leave
                      </a>
                      <a href="/leave-history" className="btn btn-warning btn-lg">
                        <i className="fas fa-history me-2"></i>
                        View Leave History
                      </a>
                      <a href="/holidays" className="btn btn-info btn-lg">
                        <i className="fas fa-calendar-day me-2"></i>
                        View Public Holidays
                      </a>
                    </div>
                  ) : (
                    <div className="d-grid gap-2">
                      <a href="/manager" className="btn btn-danger btn-lg">
                        <i className="fas fa-tasks me-2"></i>
                        Manage Leave Requests
                      </a>
                      <a href="/register" className="btn btn-secondary btn-lg">
                        <i className="fas fa-user-plus me-2"></i>
                        Register New Employee
                      </a>
                      <a href="/add-holiday" className="btn btn-info btn-lg">
                        <i className="fas fa-calendar-plus me-2"></i>
                        Add Public Holiday
                      </a>
                      <a href="/employee-details" className="btn btn-primary btn-lg">
                        <i className="fas fa-search me-2"></i>
                        View Employee Details
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-header bg-info text-white">
                  <h5 className="mb-0">
                    <i className="fas fa-info-circle me-2"></i>
                    System Information
                  </h5>
                </div>
                <div className="card-body">
                  {user.role === "EMPLOYEE" ? (
                    <div>
                      <h6 className="text-primary">
                        <i className="fas fa-user me-2"></i>
                        Employee Features:
                      </h6>
                      <ul className="list-unstyled">
                        <li><i className="fas fa-check text-success me-2"></i>Apply for leave requests</li>
                        <li><i className="fas fa-check text-success me-2"></i>View leave history and status</li>
                        <li><i className="fas fa-check text-success me-2"></i>Withdraw pending requests</li>
                        <li><i className="fas fa-check text-success me-2"></i>Cancel approved leaves</li>
                        <li><i className="fas fa-check text-success me-2"></i>View public holidays</li>
                      </ul>
                      <div className="alert alert-light mt-3">
                        <small>
                          <i className="fas fa-lightbulb text-warning me-1"></i>
                          <strong>Tip:</strong> You can only withdraw leaves that haven't been approved yet.
                        </small>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h6 className="text-danger">
                        <i className="fas fa-user-tie me-2"></i>
                        Manager Features:
                      </h6>
                      <ul className="list-unstyled">
                        <li><i className="fas fa-check text-success me-2"></i>Review and approve/reject leave requests</li>
                        <li><i className="fas fa-check text-success me-2"></i>Register new employees</li>
                        <li><i className="fas fa-check text-success me-2"></i>Add public holidays</li>
                        <li><i className="fas fa-check text-success me-2"></i>View employee details and history</li>
                        <li><i className="fas fa-check text-success me-2"></i>Manage team leave requests</li>
                      </ul>
                      <div className="alert alert-light mt-3">
                        <small>
                          <i className="fas fa-lightbulb text-warning me-1"></i>
                          <strong>Note:</strong> You can add remarks when approving or rejecting leaves.
                        </small>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
