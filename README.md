# Raahee — A Career AI Guide

Raahee is a full-stack career guidance web application that helps students after Class 12 turn their subjects and personal interests into personalized private- and government-sector career roadmaps.

## Features
- Interactive landing page (Home) with clean typography and background styling
- User authentication / login flow and interest selection
- Personalized career roadmap generation based on stream and interests
- REST API backend connected to MongoDB

## Tech Stack
- Frontend: React, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB (Mongoose)
- Environment Management: dotenv

## Local Setup

# 1. Clone the repository
git clone [https://github.com/ritikas08/Raahee--A-career-AI-Guide.git](https://github.com/ritikas08/Raahee--A-career-AI-Guide.git)
cd Raahee--A-career-AI-Guide

# 2. Setup and run Backend
cd backend
npm install
# Create a .env file in backend/ with:
# PORT=5000
# MONGO_URI=your_mongodb_connection_string
node server.js

# 3. Setup and run Frontend (in a new terminal)
cd frontend
npm install
npm run dev
