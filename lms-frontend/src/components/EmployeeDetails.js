import React, { useState } from "react";
import axios from "axios";

function EmployeeDetails() {
  const [empId, setEmpId] = useState("");
  const [employee, setEmployee] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [searched, setSearched] = useState(false);

  const fetchDetails = async (e) => {
    e.preventDefault();
    try {
      const [empRes, leaveRes] = await Promise.all([
        axios.get(`http://localhost:8080/employee/getemployeebyid/${empId}`),
        axios.get(`http://localhost:8080/leave/viewleavehistory/${empId}`)
      ]);

      setEmployee(empRes.data);
      setLeaves(leaveRes.data);
      setSearched(true);
    } catch (error) {
      console.error("❌ Error fetching employee details:", error);
      alert("Employee not found!");
      setEmployee(null);
      setLeaves([]);
      setSearched(true);
    }
  };

  return (
    <div className="container mt-3">
      <h4>Employee Details</h4>
      <form onSubmit={fetchDetails} className="d-flex mb-3">
        <input
          type="text"
          placeholder="Enter Employee ID"
          className="form-control me-2"
          value={empId}
          onChange={(e) => setEmpId(e.target.value)}
          required
        />
        <button className="btn btn-primary">Search</button>
      </form>

      {employee && (
        <div className="mb-3">
          <h5>Basic Info</h5>
          <ul className="list-group">
            <li className="list-group-item"><b>ID:</b> {employee.empId}</li>
            <li className="list-group-item"><b>Name:</b> {employee.firstName} {employee.lastName}</li>
            <li className="list-group-item"><b>Job:</b> {employee.job}</li>
            <li className="list-group-item"><b>Email:</b> {employee.email}</li>
            <li className="list-group-item"><b>Mobile:</b> {employee.mobile}</li>
            <li className="list-group-item"><b>Manager ID:</b> {employee.managerId}</li>
          </ul>
        </div>
      )}

      {searched && leaves.length === 0 && (
        <p className="text-muted">No leave records found for this employee.</p>
      )}

      {leaves.length > 0 && (
        <div>
          <h5>Leave History</h5>
          <table className="table table-bordered">
            <thead className="table-dark">
              <tr>
                <th>From</th>
                <th>To</th>
                <th>Type</th>
                <th>Status</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((l) => (
                <tr key={l.id}>
                  <td>{l.fromDate}</td>
                  <td>{l.toDate}</td>
                  <td>{l.leaveType}</td>
                  <td>
                    <span
                      className={`badge ${
                        l.leaveStatus === "APPLIED"
                          ? "bg-warning text-dark"
                          : l.leaveStatus === "APPROVED"
                          ? "bg-success"
                          : l.leaveStatus === "REJECTED"
                          ? "bg-danger"
                          : "bg-secondary"
                      }`}
                    >
                      {l.leaveStatus}
                    </span>
                  </td>
                  <td>{l.remarks || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default EmployeeDetails;
