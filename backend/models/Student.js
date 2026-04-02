const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  fullname: String,
  village: String,
  city: String,
  gender: String,
  email: String,
  mobile: String,
  sslc_marks: Number,
  subject_group: String,
  puc_year: String,
  college_fee: Number,
  photo: String
}, { timestamps: true });

module.exports = mongoose.model("Student", StudentSchema);