import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/students")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  /* ==============================
     📊 Statistics Calculations
  ============================== */

  const total = data.length;

  const science = data.filter(s =>
    ["PCMB", "PCMC"].includes(s.subject_group)
  ).length;

  const commerce = data.filter(s =>
    s.subject_group === "Commerce"
  ).length;

  const arts = data.filter(s =>
    s.subject_group === "Arts"
  ).length;

  const firstYear = data.filter(s =>
    s.puc_year === "1st"
  ).length;

  const secondYear = data.filter(s =>
    s.puc_year === "2nd"
  ).length;

  /* ==============================
     Group Tables
  ============================== */

  const groupByStream = (stream) =>
    data.filter(s =>
      stream === "Science"
        ? ["PCMB", "PCMC"].includes(s.subject_group)
        : s.subject_group === stream
    );

  const renderGroup = (stream) => (
    <div style={{ marginTop: "30px" }}>
      <h2>{stream} Students</h2>

      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>Sl.No</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Year</th>
            <th>Marks</th>
            <th>Subject</th>
            <th>Fee</th>
          </tr>
        </thead>
        <tbody>
          {groupByStream(stream).map((s, i) => (
            <tr key={s._id}>
              <td>{i + 1}</td>
              <td>{s.fullname}</td>
              <td className={`gender ${s.gender.toLowerCase()}`}>{s.gender}</td>
              <td>{s.puc_year}</td>
              <td>{s.sslc_marks}</td>
              <td>{s.subject_group}</td>
              <td>₹{s.college_fee}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  /* ==============================
     Return UI
  ============================== */

  return (
    <div style={{ padding: "20px" }}>

      <h1>📊 Admin Dashboard</h1>

      {/* Statistics Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "15px",
        marginTop: "20px"
      }}>
        <div style={cardStyle}>📊 Total<br /><b>{total}</b></div>
        <div style={cardStyle}>📘 Science<br /><b>{science}</b></div>
        <div style={cardStyle}>📗 Commerce<br /><b>{commerce}</b></div>
        <div style={cardStyle}>📙 Arts<br /><b>{arts}</b></div>
        <div style={cardStyle}>🎓 1st PUC<br /><b>{firstYear}</b></div>
        <div style={cardStyle}>🎓 2nd PUC<br /><b>{secondYear}</b></div>
      </div>

      {/* Tables */}
      {renderGroup("Science")}
      {renderGroup("Commerce")}
      {renderGroup("Arts")}

    </div>
  );
}

/* Card Style */
const cardStyle = {
  background: "#de3310",
  color: "white",
  padding: "15px",
  borderRadius: "10px",
  textAlign: "center",
  fontSize: "14px"
};
