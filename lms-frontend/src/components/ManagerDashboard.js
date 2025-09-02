import React, { useEffect, useState } from "react";
import axios from "axios";

function ManagerDashboard() {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(false);
  const [remarks, setRemarks] = useState({});

  const managerId = localStorage.getItem("empId");

  const fetchRequests = () => {
    axios
      .get(`http://localhost:8080/leave/viewleavehistory/${managerId}`)
      .then((res) => setRequests(res.data))
      .catch((err) => {
        console.error("Error fetching requests:", err);
        setRequests([]);
      });
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAction = (id, status) => {
    const remarkText =
      status === "REJECTED"
        ? remarks[id] || "Rejected by Manager"
        : "Approved by Manager";

    axios
      .put(
        `http://localhost:8080/leave/verifyleaverequest/${id}?status=${status}&remarks=${encodeURIComponent(
          remarkText
        )}`
      )
      .then(() => {
        setMessage(`Leave ${status} successfully!`);
        setError(false);
        fetchRequests();
      })
      .catch((err) => {
        console.error("Verification error:", err);
        setMessage(`Failed to ${status.toLowerCase()} leave.`);
        setError(true);
      });
  };

  return (
    <div className="container mt-3">
      <h4 className="mb-3">Manager Dashboard</h4>

      {message && (
        <div
          className={`alert ${error ? "alert-danger" : "alert-success"}`}
          role="alert"
        >
          {message}
        </div>
      )}

      {requests.length === 0 ? (
        <p className="text-muted">No pending leave requests.</p>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Emp ID</th>
              <th>From</th>
              <th>To</th>
              <th>Type</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r.id}>
                <td>{r.empId}</td>
                <td>{r.fromDate}</td>
                <td>{r.toDate}</td>
                <td>{r.leaveType}</td>
                <td>
                  <span
                    className={`badge ${
                      r.leaveStatus === "APPLIED"
                        ? "bg-warning text-dark"
                        : r.leaveStatus === "APPROVED"
                        ? "bg-success"
                        : r.leaveStatus === "REJECTED"
                        ? "bg-danger"
                        : "bg-secondary"
                    }`}
                  >
                    {r.leaveStatus}
                  </span>
                </td>
                <td>
                  <input
                    type="text"
                    placeholder="Enter remarks"
                    className="form-control form-control-sm"
                    value={remarks[r.id] || ""}
                    onChange={(e) =>
                      setRemarks({ ...remarks, [r.id]: e.target.value })
                    }
                  />
                </td>
                <td>
                  {r.leaveStatus === "APPLIED" && (
                    <>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => handleAction(r.id, "APPROVED")}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleAction(r.id, "REJECTED")}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ManagerDashboard;
