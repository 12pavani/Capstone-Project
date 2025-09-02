import React, { useState } from "react";
import axios from "axios";

function LeaveRequest() {
  const empId = sessionStorage.getItem("empId"); 
  const [leave, setLeave] = useState({
    empId: empId || "",
    fromDate: "",
    toDate: "",
    leaveType: "CASUAL"
  });

  const [message, setMessage] = useState(null);
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (new Date(leave.fromDate) > new Date(leave.toDate)) {
      setMessage("❌ From Date cannot be after To Date.");
      setError(true);
      return;
    }

    try {
      await axios.post("http://localhost:8080/leave/applyleaverequest", leave);
      setMessage("✅ Leave Applied Successfully!");
      setError(false);

      setLeave({
        empId: empId || "",
        fromDate: "",
        toDate: "",
        leaveType: "CASUAL"
      });
    } catch (err) {
      setMessage("❌ Failed to apply leave. Please try again.");
      setError(true);
    }
  };

  return (
    <div className="w-50 mx-auto">
      <h4>Apply Leave</h4>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Employee ID"
          className="form-control mb-2"
          value={leave.empId}
          readOnly
        />

        <input
          type="date"
          className="form-control mb-2"
          value={leave.fromDate}
          onChange={(e) => setLeave({ ...leave, fromDate: e.target.value })}
          required
        />

        <input
          type="date"
          className="form-control mb-2"
          value={leave.toDate}
          onChange={(e) => setLeave({ ...leave, toDate: e.target.value })}
          required
        />

        <select
          className="form-control mb-2"
          value={leave.leaveType}
          onChange={(e) => setLeave({ ...leave, leaveType: e.target.value })}
        >
          <option value="CASUAL">Casual</option>
          <option value="MEDICAL">Medical</option>
        </select>

        <button className="btn btn-success w-100">Apply</button>
      </form>

      {message && (
        <div className={`alert mt-3 ${error ? "alert-danger" : "alert-success"}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default LeaveRequest;
