import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import mongoose from "mongoose";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const ai = new GoogleGenAI({});

app.use(cors());
app.use(express.json());


mongoose.connect('process.env.MONGODB_URI', )
.then(()=> console.log('MongoDB connected'))
.catch((error)=> console.error('MongoDB error:', error));

app.use('/api/students',studentRoutes);

app.post("/api/roadmap", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
    });
      console.log("Calling Gemini.....")


    return res.status(200).json({
      roadmap: response.text || "No roadmap generated.",
    });
  } catch (err) {
    console.error("Error generating roadmap:", err);
    return res.status(500).json({
      error: "Failed to generate roadmap from AI.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});