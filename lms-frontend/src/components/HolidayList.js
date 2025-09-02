import React, { useEffect, useState } from "react";
import axios from "axios";

function HolidayList() {
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8080/holiday/viewholidaylist")
      .then((res) => setHolidays(res.data))
      .catch(() => setHolidays([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Loading holidays...</p>;
  }

  return (
    <div>
      <h4>Public Holidays</h4>
      {holidays.length === 0 ? (
        <p className="text-muted">No holidays found.</p>
      ) : (
        <ul className="list-group">
          {holidays.map((h) => (
            <li key={h.id} className="list-group-item">
              {h.date} - {h.holidayDetails}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default HolidayList;
