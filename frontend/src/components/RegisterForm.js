import React, { useState, useRef } from "react";
import axios from "axios";
import Webcam from "react-webcam";
import "../styles/RegisterForm.css";

export default function RegisterForm() {
  const webcamRef = useRef(null);

  const [form, setForm] = useState({
    fullname: "",
    village: "",
    city: "",
    gender: "",
    email: "",
    mobile: "",
    sslc_marks: "",
    subject_group: "",
     puc_year:"",
    college_fee: 0
  });

  /* ===============================
     Fee Calculation (0–100 only)
  ================================== */
  const calculateFee = (value) => {
    const marks = Number(value);

    if (value === "") {
      setForm({ ...form, sslc_marks: "", college_fee: 0 });
      return;
    }

    if (marks < 0 || marks > 100) {
      alert("Marks must be between 0 and 100");
      return;
    }

    let fee = 0;

    if (marks >= 90) fee = 10000;
    else if (marks >= 80) fee = 12000;
    else if (marks >= 70) fee = 15000;
    else if (marks >= 60) fee = 18000;
    else if (marks >= 35) fee = 20000;
    else fee = 25000;

    setForm({ ...form, sslc_marks: marks, college_fee: fee });
  };

  /* ===============================
     Submit Form (Auto Capture Photo)
  ================================== */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!webcamRef.current) {
      alert("Camera not ready!");
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();

    if (!imageSrc) {
      alert("Unable to capture photo!");
      return;
    }

    const dataToSend = {
      ...form,
      photo: imageSrc
    };

    try {
      const res = await axios.post("http://localhost:5000/api/students",dataToSend);

      

      if (res.data.success) {
        alert("Student Registered Successfully!");

        // Reset form after success
        setForm({
          fullname: "",
          village: "",
          city: "",
          gender: "",
          email: "",
          mobile: "",
          sslc_marks: "",
          subject_group: "",
          puc_year:"",
          college_fee: 0
        });
      } else {
        alert("Error Saving Data");
      }

    } catch (error) {
      console.error(error);
      alert("Backend connection error");
    }
  };

  return (
    <div className="register-container">
      <h2>PUC Student Registration</h2>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Full Name"
          required
          value={form.fullname}
          onChange={(e) =>
            setForm({ ...form, fullname: e.target.value })
          }
        />

        <input
          placeholder="Village"
          value={form.village}
          onChange={(e) =>
            setForm({ ...form, village: e.target.value })
          }
        />

        <input
          placeholder="City"
          value={form.city}
          onChange={(e) =>
            setForm({ ...form, city: e.target.value })
          }
        />

        <select
          required
          value={form.gender}
          onChange={(e) =>
            setForm({ ...form, gender: e.target.value })
          }
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input
          type="email"
          placeholder="Email ID"
          required
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="Mobile Number"
          required
          value={form.mobile}
          onChange={(e) =>
            setForm({ ...form, mobile: e.target.value })
          }
        />

        <input
          type="number"
          min="0"
          max="100"
          placeholder="SSLC Marks"
          required
          value={form.sslc_marks}
          onChange={(e) => calculateFee(e.target.value)}
        />

        <p>College Fee: ₹ {form.college_fee}</p>
        <select
          required
          value={form.puc_year}
          onChange={(e) =>
            setForm({ ...form, puc_year: e.target.value })
          }
        >       
          <option value="">Select PUC Year</option>
          <option value="1st">1st PUC</option>
          <option value="2nd">2nd PUC</option>
        </select>

        <select
          required
          value={form.subject_group}
          onChange={(e) =>
            setForm({ ...form, subject_group: e.target.value })
          }
        >
        
          <option value="">Select Subject Group</option>
          <option value="PCMB">Science - PCMB</option>
          <option value="PCMC">Science - PCMC</option>
          <option value="Commerce">Commerce</option>
          <option value="Arts">Arts</option>
        </select>

        <h3>Live Camera</h3>

        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          width={300}
          videoConstraints={{ facingMode: "user" }}
        />

        <button type="submit" className="submit-btn">
          Register
        </button>

      </form>
    </div>
  );
}
