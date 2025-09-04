// Loading the Packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Create Express App
const app = express();
app.use(express.json());
app.use(cors());

// Database Connect
mongoose
  .connect("mongodb://127.0.0.1:27017/BITTASK")
  .then(() => console.log("BIT MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// Schema + Model
const Course = mongoose.model(
  "course",
  new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true }
  }),
  "courses"
);

// ROUTES

// READ: Get all students
app.get("/courses", async (_req, res) => {
  try {
    const course = await Course.find();
    res.json(course);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// CREATE: Add new student
app.post("/", async (req, res) => {
  try {
    const student = await Student.create({
      name: req.body.name,
      age: Number(req.body.age),
      email: req.body.email,
      department: req.body.department,
      phone_no: Number(req.body.phone_no), 
      address: req.body.address,
      year: req.body.year,
    });
    res.status(201).json(student);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// UPDATE: Edit student by ID
app.put("/:id", async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
        email: req.body.email,
        department: req.body.department,
        phone_no: Number(req.body.phone_no),
        address: req.body.address,
        year: req.body.year,
      },
    );
    if (!updated) return res.status(404).json({ error: "Not Found" });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE: Remove student by ID
app.delete("/:id", async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not Found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// START SERVER
app.listen(4000, () =>
  console.log("Server running at http://localhost:4000")
);
