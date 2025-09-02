import React, { useEffect, useState } from "react";
import axios from "axios";

function LeaveHistory() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(false);

  const empId = sessionStorage.getItem("empId"); 

  const fetchHistory = () => {
    if (!empId) {
      setMessage("⚠️ Employee ID not found in sessionStorage.");
      setLoading(false);
      return;
    }

    setLoading(true);
    axios
      .get(`http://localhost:8080/leave/viewleavehistory/${empId}`)
      .then((res) => {
        setLeaves(res.data);
        setError(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching leave history:", err);
        setLeaves([]);
        setError(true);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleWithdraw = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:8080/leave/withdrawleave/${id}`
      );
      console.log("Withdraw response:", res.data);
      setMessage("✅ Leave Withdrawn Successfully!");
      setError(false);
      fetchHistory();
    } catch (err) {
      console.error("❌ Withdraw error:", err.response?.data || err.message);
      setMessage("❌ Failed to withdraw leave.");
      setError(true);
    }
  };

  const handleCancel = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:8080/leave/cancelleave/${id}`
      );
      console.log("Cancel response:", res.data);
      setMessage("✅ Leave Cancelled Successfully!");
      setError(false);
      fetchHistory();
    } catch (err) {
      console.error("❌ Cancel error:", err.response?.data || err.message);
      setMessage("❌ Failed to cancel leave.");
      setError(true);
    }
  };

  return (
    <div className="container mt-3">
      <h4 className="mb-3">Leave History</h4>

      {message && (
        <div
          className={`alert ${error ? "alert-danger" : "alert-success"}`}
          role="alert"
        >
          {message}
        </div>
      )}

      {loading ? (
        <p>Loading leave history...</p>
      ) : leaves.length === 0 ? (
        <p className="text-muted">No leave history found.</p>
      ) : (
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>From</th>
              <th>To</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action</th>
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
                      l.leaveStatus === "APPROVED"
                        ? "bg-success"
                        : l.leaveStatus === "REJECTED"
                        ? "bg-danger"
                        : l.leaveStatus === "WITHDRAWN"
                        ? "bg-secondary"
                        : l.leaveStatus === "CANCELLED"
                        ? "bg-dark"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {l.leaveStatus}
                  </span>
                </td>
                <td>
                  {l.leaveStatus === "APPLIED" && (
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => handleWithdraw(l.id)}
                    >
                      Withdraw
                    </button>
                  )}
                  {l.leaveStatus === "APPROVED" && (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleCancel(l.id)}
                    >
                      Cancel
                    </button>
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

export default LeaveHistory;
