import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  sname: String,
  age: Number,
  gender: String,
  courses: [String],
  admissionDate: Date,
  rollno: String,
});

export const Student = mongoose.model("Student", studentSchema);
