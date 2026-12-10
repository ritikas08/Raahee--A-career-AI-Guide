import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Interests from "./pages/Interests";
import Roadmap from "./pages/Roadmap";
import { API_URL } from "./api";

function App() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("raaheeStudent");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [interestData, setInterestData] = useState(() => {
    try {
      const saved = localStorage.getItem("raaheeInterests");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [roadmapText, setRoadmapText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGetStarted = () => {
    if (user?.isLoggedIn) {
      navigate("/interests");
    } else {
      navigate("/login");
    }
  };

  const handleLoginSuccess = (studentData) => {
    const loggedInUser = { ...studentData, isLoggedIn: true };
    setUser(loggedInUser);
    localStorage.setItem("raaheeStudent", JSON.stringify(loggedInUser));
    navigate("/interests");
  };

  const handleLogout = () => {
    localStorage.removeItem("raaheeStudent");
    localStorage.removeItem("raaheeInterests");
    setUser(null);
    setInterestData(null);
    setRoadmapText("");
    navigate("/");
  };

  const handleNavigate = (section) => {
    if (section === "home") {
      navigate("/");
    } else if (section === "interests") {
      navigate(user?.isLoggedIn ? "/interests" : "/login");
    } else if (section === "roadmap") {
      navigate(user?.isLoggedIn ? "/roadmap" : "/login");
    }
  };

  const handleInterestsSubmit = async (formData) => {
    setInterestData(formData);
    localStorage.setItem("raaheeInterests", JSON.stringify(formData));
    setError("");
    setLoading(true);
    navigate("/roadmap");

    try {`
      const promptText = Create a clear, practical career roadmap for a Class 12 student.
Student Name: ${user?.name || "Student"}
12th Stream: ${formData.stream}
Interests: ${formData.interests}
Preferred Sector: ${formData.sector || "Both"}

Include:
1. Private Sector & Skill Path
2. Government Sector & Exam Path
3. Step-by-Step Action Plan;`

      const res = await fetch(`${API_URL}/api/roadmap`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: user?.name,
          ...formData,
          prompt: promptText,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Roadmap generation failed");
      setRoadmapText(data.roadmap || "");
    } catch (err) {
      setError(
        err.message || "Something went wrong while generating the roadmap."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar
        user={user}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="pt-20 sm:pt-24">
        <Routes>
          <Route
            path="/"
            element={<Home onGetStarted={handleGetStarted} />}
          />

          <Route
            path="/login"
            element={
              user?.isLoggedIn ? (
                <Navigate to="/interests" replace />
              ) : (
                <Login onLoginSuccess={handleLoginSuccess} />
              )
            }
          />

          <Route
            path="/interests"
            element={
              user?.isLoggedIn ? (
                <Interests
                  user={user}
                  initialData={interestData}
                  onSubmitInterests={handleInterestsSubmit}
                  loading={loading}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/roadmap"
            element={
              user?.isLoggedIn ? (
                <Roadmap
                  user={user}
                  interestData={interestData}
                  roadmap={roadmapText}
                  loading={loading}
                  error={error}
                  onRegenerate={() =>
                    interestData && handleInterestsSubmit(interestData)
                  }
                  onEditInterests={() => navigate("/interests")}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

// import React, { useRef, useState } from "react";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Interests from "./pages/Interests";
// import Roadmap from "./pages/Roadmap";
// import { API_URL } from "./api";

// const getInitialUser = () => {
//   try {
//     const saved = localStorage.getItem("raaheeStudent");
//     return saved ? JSON.parse(saved) : null;
//   } catch {
//     return null;
//   }
// };

// function App() {
//   const [user, setUser] = useState(getInitialUser);

//   const [showLogin, setShowLogin] = useState(false);
//   const [showInterests, setShowInterests] = useState(false);
//   const [showRoadmap, setShowRoadmap] = useState(false);

//   const [interestData, setInterestData] = useState(null);
//   const [roadmapText, setRoadmapText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const homeRef = useRef(null);
//   const loginRef = useRef(null);
//   const interestsRef = useRef(null);
//   const roadmapRef = useRef(null);

//   const scrollToSection = (ref) => {
//     setTimeout(() => {
//       ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
//     }, 100);
//   };

//   const handleNavigate = (section) => {
//     if (section === "home") {
//       scrollToSection(homeRef);
//     } else if (section === "login") {
//       setShowLogin(true);
//       scrollToSection(loginRef);
//     } else if (section === "interests" && user?.isLoggedIn) {

//       setShowInterests(true);
//       scrollToSection(interestsRef);
//     } else if (section === "roadmap" && user?.isLoggedIn) {
//       setShowInterests(false);
//       setShowRoadmap(true);
//       scrollToSection(roadmapRef);
//     }
//   };

//   const handleGetStarted = () => {
//     if (user?.isLoggedIn) {
//       setShowInterests(true);
//       scrollToSection(interestsRef);
//     } else {
//       setShowLogin(true);
//       scrollToSection(loginRef);
//     }
//   };

//   const handleLoginSuccess = (studentData) => {
//     setUser(studentData);
//     setShowLogin(false);
//     setShowInterests(true);
//     scrollToSection(interestsRef);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("raaheeStudent");
//     localStorage.removeItem("raaheeInterests");
//     setUser(null);
//     setInterestData(null);
//     setRoadmapText("");
//     setShowLogin(false);
//     setShowInterests(false);
//     setShowRoadmap(false);
//     scrollToSection(homeRef);
//   };

//   const handleInterestsSubmit = async (formData) => {
//     setInterestData(formData);
//     setError("");
//     setLoading(true);
//     setShowRoadmap(true);
//     scrollToSection(roadmapRef);
//     setShowInterests(false);

//     try {
//          const promptText =
//       `Create a clear, practical career roadmap for a Class 12 student based on the following details:
//       Student Name: ${user?.name || "Student"}
//       12th Stream: ${formData.stream}
//       Interests: ${formData.interests}
//       Preferred Sector: ${formData.sector || "Both"}

//       Include:
//       1. Private Sector & Skill Path
//       2. Government Sector & Exam Path
//       3. Step-by-Step Action Plan`
//     ;
  
//       const res = await fetch(`${API_URL}/api/roadmap`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           name: user?.name,
//           ...formData,
//           prompt: promptText,
//         }),
//       });
  

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Roadmap generation failed");
//       setRoadmapText(data.roadmap || "");
//     } catch (err) {
//       setError(
//         err.message || "Something went wrong while generating the roadmap."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <div className="min-h-screen w-full overflow-x-hidden">
//       <Navbar user={user} onNavigate={handleNavigate} onLogout={handleLogout} />

//       <main className="pt-20 sm:pt-24">

//      { !showRoadmap && !showInterests && !showLogin && (
//       <div ref={homeRef} className="scroll-mt-16 sm:scroll-mt-20">
//         <Home onGetStarted={handleGetStarted} />
//       </div>
// )}

//       {showLogin && !user?.isLoggedIn && (
//         <div ref={loginRef} className="scroll-mt-16 sm:scroll-mt-20">
//           <Login onLoginSuccess={handleLoginSuccess} />
//         </div>
//       )}

//       {showInterests && user?.isLoggedIn && (
//         <div ref={interestsRef} className="scroll-mt-16 sm:scroll-mt-20">
//           <Interests
//             user={user}
//             onSubmitInterests={handleInterestsSubmit}
//             loading={loading}
//           />
//         </div>
//       )}

//       {showRoadmap && user?.isLoggedIn && (
//         <div ref={roadmapRef} className="scroll-mt-16 sm:scroll-mt-20">
//           <Roadmap
//             user={user}
//             interestData={interestData}
//             roadmap={roadmapText}
//             loading={loading}
//             error={error}
//             onRegenerate={() =>
//               interestData && handleInterestsSubmit(interestData)
//             }
//             onEditInterests={() => {
//               setShowInterests(true);
//               scrollToSection(interestsRef);
//             }}
//           />
//         </div>
//       )}
//       </main>
//     </div>
//   );
// }

// export default App;