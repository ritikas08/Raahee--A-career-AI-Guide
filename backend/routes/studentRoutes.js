import express from "express";
import Student from "../models/Student.js";


const router = express.Router();
// 1. Login / Register student in MongoDB
router.post("/login", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required." });
    }

    const cleanEmail = email.trim().toLowerCase();
    let student = await Student.findOne({ email: cleanEmail });

    if (!student) {
      student = await Student.create({ name: name.trim(), email: cleanEmail });
    } else {
      student.name = name.trim();
      await student.save();
    }

    res.status(200).json({
      student: {
        _id: student._id,
        name: student.name,
        email: student.email,
        stream: student.stream,
        interests: student.interests,
        sector: student.sector,
        isLoggedIn: true,
      },
    });
  } catch (err) {
    console.error(" Login route error:", err);
    res.status(500).json({ error: "Database login error." });
    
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
    res.status(500).json({ error: "Failed to save interests in MongoDB." });
  }
});

export default router;