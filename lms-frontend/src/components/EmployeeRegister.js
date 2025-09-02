import React, { useState } from "react";
import axios from "axios";

function EmployeeRegister() {
  const [emp, setEmp] = useState({
    empId: "",
    firstName: "",
    lastName: "",
    job: "",
    mobile: "",
    email: "",
    managerId: ""
  });

  const [message, setMessage] = useState(null);   
  const [error, setError] = useState(false);      

  const handleChange = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/employee/addemployee", emp);
      setMessage("✅ Employee Registered Successfully!");
      setError(false);
      setEmp({
        empId: "",
        firstName: "",
        lastName: "",
        job: "",
        mobile: "",
        email: "",
        managerId: ""
      });
    } catch (err) {
      setMessage("❌ Failed to register employee. Please try again.");
      setError(true);
    }
  };

  return (
    <div className="w-50 mx-auto">
      <h4>Employee Registration</h4>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="empId"
          value={emp.empId}
          placeholder="Employee ID (e.g. SUTH25001)"
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="firstName"
          value={emp.firstName}
          placeholder="First Name"
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="lastName"
          value={emp.lastName}
          placeholder="Last Name"
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="job"
          value={emp.job}
          placeholder="Job Title"
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="tel"
          name="mobile"
          value={emp.mobile}
          placeholder="Mobile (10 digits)"
          onChange={handleChange}
          className="form-control mb-2"
          pattern="[0-9]{10}"
          required
        />
        <input
          type="email"
          name="email"
          value={emp.email}
          placeholder="Email"
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="managerId"
          value={emp.managerId}
          placeholder="Manager ID"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <button className="btn btn-primary w-100">Register</button>
      </form>

      {message && (
        <div className={`alert mt-3 ${error ? "alert-danger" : "alert-success"}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default EmployeeRegister;
