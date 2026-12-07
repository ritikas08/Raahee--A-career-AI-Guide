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
      <section className="pt-24 pb-12 px-4 min-h-screen flex items-center justify-center bg-white">
        <div className="max-w-md bg-cyan-50 p-8 rounded-2xl shadow-md border border-cyan-100 text-center">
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
    <section className=" flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-12 pb-14 px-4 py-12 bg-white">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-cyan-50 mt-6 p-6 rounded-2xl shadow-sm border border-cyan-100 flex flex-wrap items-center justify-between gap-4">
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
          <div className="bg-cyan-50 p-8 rounded-2xl shadow-sm border border-cyan-100 text-center">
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

            <div className="prose max-w-none space-y-3 text-slate-700 leading-relaxed">
              <ReactMarkdown>
              {roadmapText}
              </ReactMarkdown>
              </div>
            
          
        )}
      </div>
    </section>
  );
}

export default Roadmap;

// import React from "react";
// import ReactMarkdown from "react-markdown";

// function Roadmap({
//   user,
//   interestData,
//   roadmap,
//   loading,
//   error,
//   onRegenerate,
//   onEditInterests,
// }) 

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import ReactMarkdown from 'react-markdown'
// import { API_URL } from "../api";

// function Roadmap() {
//   const navigate = useNavigate();

//   const [student, setStudent] = useState(null);
//   const [interests, setInterests] = useState(null);
//   const [roadmapText, setRoadmapText] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");

//   const buildPrompt = (studentInfo, interestInfo) => {
//     return `
//       Create a clear, practical career roadmap for a Class 12 student based on the following details:
//       Student Name: ${studentInfo?.name || "Student"}
//       12th Stream: ${interestInfo.stream}
//       Interests: ${interestInfo.interests}
//       Preferred Sector: ${interestInfo.sector || "Both"}

//       Include:
//       1. Private Sector & Skill Path
//       2. Government Sector & Exam Path
//       3. Step-by-Step Action Plan
//     ;`
//   };

//   const fetchRoadmap = async (studentInfo, interestInfo) => {
//     setIsLoading(true);
//     setError("");

//     try {
//       const response = await fetch(`${API_URL}/api/roadmap`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           prompt: buildPrompt(studentInfo, interestInfo),
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Failed to fetch roadmap from the server.");
//       }

//       const data = await response.json();
//       setRoadmapText(data.roadmap || "Roadmap not available. Please try again later.");
//     } catch (err) {
//       setError(err.message || "Something went wrong while generating the roadmap.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     const savedStudent = localStorage.getItem("raaheeStudent");
//     const savedInterests = localStorage.getItem("raaheeInterests");

//     const parsedStudent = savedStudent ? JSON.parse(savedStudent) : null;
//     const parsedInterests = savedInterests ? JSON.parse(savedInterests) : null;

//     setStudent(parsedStudent);
//     setInterests(parsedInterests);

//     if (parsedInterests) {
//       fetchRoadmap(parsedStudent, parsedInterests);
//     }
//   }, []);

// {
//   if (!interestData && !loading) {
//     return (
//       <section className="py-12 sm:py-16 px-4 sm:px-6 flex items-center justify-center bg-cyan-50">
//         <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-cyan-100 text-center">
//           <h2 className="text-xl font-bold text-cyan-950 mb-2">
//             No Interests Found Yet
//           </h2>
//           <p className="text-sm text-gray-600 mb-6">
//             Please fill out your interests first to generate a personalized
//             roadmap.
//           </p>
//           {onEditInterests && (
//             <button
//               type="button"
//               onClick={onEditInterests}
//               className="w-full sm:w-auto bg-cyan-950 hover:bg-cyan-800 text-white font-medium px-6 py-3 sm:py-2.5 rounded-lg transition duration-200 cursor-pointer"
//             >
//               Go to Interests
//             </button>
//           )}
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="py-12 sm:py-16 px-4 sm:px-6 bg-cyan-50">
//       <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6">
//         {/* Header Card */}
//         <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-cyan-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//           <div>
//             <h2 className="text-xl sm:text-2xl font-bold text-cyan-950">
//               {user?.name ? `${user.name}'s Roadmap` : "Your Career Roadmap"}
//             </h2>
//             {interestData && (
//               <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
//                 Stream: <strong>{interestData.stream}</strong> • Interests:{" "}
//                 <strong>{interestData.interests}</strong> • Sector:{" "}
//                 <strong>{interestData.sector}</strong>
//               </p>
//             )}
//           </div>

//           <div className="flex w-full sm:w-auto gap-2.5">
//             <button
//               type="button"
//               onClick={onRegenerate}
//               disabled={loading}
//               className="flex-1 sm:flex-none px-4 py-2.5 text-sm font-medium bg-cyan-950 hover:bg-cyan-800 disabled:opacity-50 text-white rounded-lg transition duration-200 cursor-pointer"
//             >
//               {loading ? "Generating..." : "Regenerate"}
//             </button>

//             {onEditInterests && (
//               <button
//                 type="button"
//                 onClick={onEditInterests}
//                 className="flex-1 sm:flex-none px-4 py-2.5 text-sm font-medium text-cyan-950 border border-cyan-300 hover:bg-cyan-50 rounded-lg transition duration-200 cursor-pointer"
//               >
//                 Edit Interests
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Loading State */}
//         {loading && (
//           <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-cyan-100 text-center">
//             <p className="text-sm sm:text-base text-cyan-900 font-medium">
//               Raahee AI is generating your personalized roadmap... Please wait.
//             </p>
//             <p className="text-xs sm:text-sm text-gray-600 mt-2">
//               This may take a few moments. Thank you for your patience!
//             </p>
//           </div>
//         )}

//         {/* Error State */}
//         {!loading && error && (
//           <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-red-200 text-center space-y-3">
//             <p className="text-red-600 text-sm font-medium">{error}</p>
//             <button
//               type="button"
//               onClick={onRegenerate}
//               className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg cursor-pointer"
//             >
//               Try Again
//             </button>
//           </div>
//         )}

//         {/* Roadmap Content Card */}
//         {!loading && !error && roadmap && (
//           <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-cyan-100 overflow-x-auto">
//             <div className="prose prose-sm sm:prose max-w-none text-slate-800 leading-relaxed wrap-break-word space-y-3">
//               <ReactMarkdown>{roadmap}</ReactMarkdown>
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
// }

// export default Roadmap;