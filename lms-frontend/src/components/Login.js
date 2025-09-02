import React, { useState } from "react";

function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    empId: "",
    role: "EMPLOYEE"
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateEmpId = (empId) => {
    const pattern = /^[A-Z]{4}\d{5}$/;
    return pattern.test(empId);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value.toUpperCase()
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.empId.trim()) {
      newErrors.empId = "Employee ID is required";
    } else if (!validateEmpId(formData.empId)) {
      newErrors.empId = "Invalid format. Example: SUTH25001";
    }

    if (!formData.role) {
      newErrors.role = "Please select a role";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onLogin(formData.empId, formData.role);
    } catch (error) {
      console.error("Login failed:", error);
      setErrors({ submit: "Login failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow-lg border-0">
          <div className="card-header bg-primary text-white text-center py-4">
            <h3 className="mb-0">Login to System</h3>
            <p className="mb-0 mt-2 opacity-75">Enter your credentials to continue</p>
          </div>
          
          <div className="card-body p-4">
            <form onSubmit={handleSubmit} noValidate>
              {errors.submit && (
                <div className="alert alert-danger" role="alert">
                  {errors.submit}
                </div>
              )}

              <div className="mb-3">
                <label htmlFor="empId" className="form-label">Employee ID</label>
                <input
                  type="text"
                  id="empId"
                  name="empId"
                  className={`form-control ${errors.empId ? 'is-invalid' : ''}`}
                  placeholder="Enter Employee ID (e.g., SUTH25001)"
                  value={formData.empId}
                  onChange={handleInputChange}
                  maxLength="9"
                  disabled={isLoading}
                  autoFocus
                />
                {errors.empId && (
                  <div className="invalid-feedback">{errors.empId}</div>
                )}
                <div className="form-text">
                  Format: 4 letters + 5 digits (Company code + Year + Serial number)
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="role" className="form-label">Role</label>
                <select
                  id="role"
                  name="role"
                  className={`form-select ${errors.role ? 'is-invalid' : ''}`}
                  value={formData.role}
                  onChange={handleInputChange}
                  disabled={isLoading}
                >
                  <option value="">Select your role</option>
                  <option value="EMPLOYEE">Employee</option>
                  <option value="MANAGER">Manager</option>
                </select>
                {errors.role && (
                  <div className="invalid-feedback">{errors.role}</div>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 py-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="spinner-border spinner-border-sm" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </span>
                ) : "Login"}
              </button>
            </form>
          </div>

          <div className="card-footer bg-light text-center py-3">
            <small className="text-muted">Contact IT support if you face any login issues</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
