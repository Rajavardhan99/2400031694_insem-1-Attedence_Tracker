import React, { useState } from "react";

function AttendanceTracker() {
  const students = ["John", "Alice", "Bob", "Sara"];
  const [present, setPresent] = useState([]);

  const handleCheck = (name) => {
    setPresent((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  return (
    <div>
      <h2>Attendance Tracker</h2>
      {students.map((name) => (
        <div key={name}>
          <input
            type="checkbox"
            checked={present.includes(name)}
            onChange={() => handleCheck(name)}
          />
          {name}
        </div>
      ))}
      <p>Total Present: {present.length}</p>
    </div>
  );
}

export default AttendanceTracker;
