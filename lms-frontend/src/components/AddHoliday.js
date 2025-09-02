import React, { useState } from "react";
import axios from "axios";

function AddHoliday() {
  const [holiday, setHoliday] = useState({ date: "", holidayDetails: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setHoliday({ ...holiday, [e.target.name]: e.target.value });
    setMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!holiday.date || !holiday.holidayDetails.trim()) {
      setMessage({ type: "error", text: "Please fill in all fields." });
      return;
    }

    console.log("Submitting holiday:", holiday); 

    setIsLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:8080/holiday/addholidaydetails",
        holiday,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200 || response.status === 201) {
        setMessage({ type: "success", text: "Holiday added successfully!" });
        setHoliday({ date: "", holidayDetails: "" });
      } else {
        setMessage({ type: "error", text: "Failed to add holiday." });
      }
    } catch (error) {
      console.error(error.response || error);
      setMessage({ type: "error", text: "Server error. Try again later." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-6">
        <div className="card shadow-sm">
          <div className="card-header bg-primary text-white text-center">
            <h4 className="mb-0">Add Public Holiday</h4>
          </div>
          <div className="card-body">
            {message && (
              <div
                className={`alert ${
                  message.type === "success" ? "alert-success" : "alert-danger"
                }`}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="date" className="form-label">
                  Holiday Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  className="form-control"
                  value={holiday.date}
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="holidayDetails" className="form-label">
                  Holiday Description
                </label>
                <input
                  type="text"
                  id="holidayDetails"
                  name="holidayDetails"
                  className="form-control"
                  placeholder="Enter holiday description"
                  value={holiday.holidayDetails}
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={isLoading}
              >
                {isLoading ? "Adding..." : "Add Holiday"}
              </button>
            </form>
          </div>
          <div className="card-footer text-center text-muted">
            Contact IT support if you face any issues.
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddHoliday;
