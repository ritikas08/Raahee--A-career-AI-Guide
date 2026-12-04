import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from 'react-markdown'
import { API_URL } from "../api";

function Roadmap() {
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [interests, setInterests] = useState(null);
  const [roadmapText, setRoadmapText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const buildPrompt = (studentInfo, interestInfo) => {
    return `
      Create a clear, practical career roadmap for a Class 12 student based on the following details:
      Student Name: ${studentInfo?.name || "Student"}
      12th Stream: ${interestInfo.stream}
      Interests: ${interestInfo.interests}
      Preferred Sector: ${interestInfo.sector || "Both"}

      Include:
      1. Private Sector & Skill Path
      2. Government Sector & Exam Path
      3. Step-by-Step Action Plan
    ;`
  };

  const fetchRoadmap = async (studentInfo, interestInfo) => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/roadmap`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: buildPrompt(studentInfo, interestInfo),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch roadmap from the server.");
      }

      const data = await response.json();
      setRoadmapText(data.roadmap || "Roadmap not available. Please try again later.");
    } catch (err) {
      setError(err.message || "Something went wrong while generating the roadmap.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const savedStudent = localStorage.getItem("raaheeStudent");
    const savedInterests = localStorage.getItem("raaheeInterests");

    const parsedStudent = savedStudent ? JSON.parse(savedStudent) : null;
    const parsedInterests = savedInterests ? JSON.parse(savedInterests) : null;

    setStudent(parsedStudent);
    setInterests(parsedInterests);

    if (parsedInterests) {
      fetchRoadmap(parsedStudent, parsedInterests);
    }
  }, []);

  const handleRegenerate = () => {
    if (interests) {
      fetchRoadmap(student, interests);
    }
  };

  if (!interests && !isLoading) {
    return (
      <section className="pt-24 pb-12 px-4 min-h-screen flex items-center justify-center bg-cyan-50">
        <div className="max-w-md bg-white p-8 rounded-2xl shadow-md border border-cyan-100 text-center">
          <h1 className="text-xl font-bold text-cyan-950 mb-2">
            No Interests Found Yet
          </h1>
          <p className="text-sm text-gray-600 mb-6">
            Please fill out your interests first to generate a personalized roadmap.
          </p>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => navigate("/interests")}
              className="bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-6 py-2.5 rounded-lg cursor-pointer"
            >
              Go to Interests
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-12 pb-14 px-4 py-12 bg-cyan-50">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white mt-6 p-6 rounded-2xl shadow-sm border border-cyan-100 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-cyan-950">
              {student?.name ? `${student.name}'s Roadmap` : "Your Career Roadmap"}
            </h1>
            {interests && (
              <p className="text-sm text-gray-600 mt-1">
                Stream: <strong>{interests.stream}</strong> • Interests:{" "}
                <strong>{interests.interests}</strong>
              </p>
            )}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleRegenerate}
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 text-white rounded-lg cursor-pointer"
            >
              {isLoading ? "Generating..." : "Regenerate"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/interests")}
              className="px-4 py-2 text-sm font-medium text-cyan-700 border border-cyan-300 hover:bg-cyan-50 rounded-lg cursor-pointer"
            >
              Edit Interests
            </button>
          </div>
        </div>

        {isLoading && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-cyan-100 text-center">
            <p className="text-cyan-800 font-medium">
              Raahee AI generating your personalized roadmap... Please wait.
            </p>
            <p className="text-sm text-gray-600 mt-2">
              This may take a few moments. Thank you for your patience!
            </p>
          </div>
        )}

        {!isLoading && error && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-200 text-center space-y-3">
            <p className="text-red-600 text-sm font-medium">{error}</p>
            <button
              type="button"
              onClick={handleRegenerate}
              className="px-4 py-2 text-sm font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {!isLoading && !error && roadmapText && (

          // <div className="bg-white p-6 rounded-2xl shadow-sm border border-cyan-100">
            // <div className="whitespace-pre-line text-sm leading-relaxed text-gray-800">
            <div className="prose max-w-none space-y-3 text-slate-700 leading-relaxed">
              <ReactMarkdown>
              {roadmapText}
              </ReactMarkdown>
              </div>
            // </div>
          // </div>
        )}
      </div>
    </section>
  );
}

export default Roadmap;