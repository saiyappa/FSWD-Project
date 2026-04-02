const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Student = require("./models/Student");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/pucDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

/* ===============================
   SAVE STUDENT API
================================ */

app.post("/api/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
});

/* ===============================
   GET ALL STUDENTS
================================ */

app.get("/api/students", async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  res.json(students);
});

/* ===============================
   DELETE STUDENT
================================ */

app.delete("/api/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ===============================
   EXPORT EXCEL
================================ */

app.get("/api/export", async (req, res) => {
  const students = await Student.find();

  let data = "Name\tYear\tSubject\tMarks\tFee\n";

  students.forEach(s => {
    data += `${s.fullname}\t${s.puc_year}\t${s.subject_group}\t${s.sslc_marks}\t${s.college_fee}\n`;
  });

  res.setHeader("Content-Type", "application/vnd.ms-excel");
  res.setHeader("Content-Disposition", "attachment; filename=students.xls");

  res.send(data);
});

app.get("/", (req, res) => {
  res.send("🚀 PUC MERN Backend Running Successfully");
});
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});