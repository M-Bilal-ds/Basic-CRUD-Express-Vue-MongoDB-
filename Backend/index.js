import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { Student } from "./mongoose.js";

const app = express();
const port = 3000;

mongoose.connect("mongodb+srv://bilal:Hmnvai66!@firstcluster.opw5k27.mongodb.net/?retryWrites=true&w=majority&appName=firstCluster"
  ).then(() => console.log("Connection Successful"));

app.use(cors());
app.use(express.json());

app.get("/students", async (req, res) => {
  const { rollno, sname, ageGt, ageLt, sort } = req.query;

  let filter = {};
  if (rollno) filter.rollno = rollno;
  if (sname) filter.sname = { $regex: sname, $options: "i" };
  if (ageGt || ageLt) {filter.age = {};
    if (ageGt) filter.age.$gt = Number(ageGt);
    if (ageLt) filter.age.$lt = Number(ageLt);}

  try {
    const query = Student.find(filter);
    const students = await query.exec();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/form", async (req, res) => {
  try {
    const payload = req.body;
    const latestStudent = await Student.findOne().sort({ rollno: -1 });

    let nextRoll = 1;
    if (latestStudent && !isNaN(parseInt(latestStudent.rollno))) {
      nextRoll = parseInt(latestStudent.rollno) + 1;
    }

    const newStudent = new Student({ ...payload, rollno: nextRoll.toString() });
    await newStudent.save();

    res.status(201).json(newStudent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/form/:id", async (req, res) => {
  const rollno = req.params.id;

  try {
    const updated = await Student.findOneAndUpdate({ rollno }, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ error: "No student found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/form/:id", async (req, res) => {
  const rollno = req.params.id;

  try {
    const deleted = await Student.findOneAndDelete({ rollno });
    if (!deleted) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`API running at http://localhost:${port}`);
});
