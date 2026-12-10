import express from "express";
import Student from "../models/Student.js";


const router = express.Router();
// 1. Login / Register student in MongoDB
router.post("/signup", async (req, res) => {
  try {

    const name = req.body.name ? req.body.name.trim() : "";
    const email = req.body.email ? req.body.email.trim().toLowerCase() : "";

    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required." });
    }
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ error: "This email is already registered. Please login." });
    }

    const newStudent = await Student.create({ name, email });
    res.status(201).json({
      message: "Student registered successfully.",
      student: newStudent,
    });
  } catch (err) {
   
    if(err?.code === 11000) {
      return res.status(400).json({ error: "This email is already registered. Please login." });
    }
     console.error("Signup error:", err);
     return res.status(500).json({ error: "Server error during signup. Please try again later." });
  }
});
  
router.post("/login", async (req, res) => {
  try {
    const email = req.body.email ? req.body.email.trim().toLowerCase() : "";
    if (!email) {
      return res.status(400).json({ error: "Email is required." });
    }

    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(404).json({ error: "Please create an account first." });
    }

    return res.status(200).json({
      message: "Logged in successfully.",
      student,
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Server error during login. Please try again later." });
  }
});
// 2. Save Stream, Interests & Sector in MongoDB
router.post("/interests", async (req, res) => {
  try {
    const { email, stream, interests, sector } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Student email is required." });
    }

    const updatedStudent = await Student.findOneAndUpdate(
      { email: email.trim().toLowerCase() },
      { stream, interests, sector },
      { new: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ error: "Student not found." });
    }

    res.status(200).json({ student: updatedStudent });
  } catch (err) {
    console.error("Save interests error:", err);
    return res.status(500).json({ error: "Server error during interest saving. Please try again later." });
  }
});

export default router;