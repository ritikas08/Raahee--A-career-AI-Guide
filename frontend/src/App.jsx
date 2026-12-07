
// import React from "react";
// import  { useRef, useState } from "react";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Interests from "./pages/Interests";
// import Roadmap from "./pages/Roadmap";
// import { API_URL } from "./api";

// function App() {
//   const [user, setUser] = useState(null);

//   const [showLogin, setShowLogin] = useState(false);
//   const [showInterests, setShowInterests] = useState(false);
//   const [showRoadmap, setShowRoadmap] = useState(false);

//   const [interestData, setInterestData] = useState(null);
//   const [roadmapText, setRoadmapText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const loginRef = useRef(null);
//   const interestsRef = useRef(null);
//   const roadmapRef = useRef(null);

//   const scrollToSection = (ref) => {
//     setTimeout(() => {
//       ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
//     }, 100);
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

//   const handleInterestsSubmit = async (formData) => {
//     setInterestData(formData);
//     setError("");
//     setLoading(true);
//     setShowRoadmap(true);
//     scrollToSection(roadmapRef);

//     try {
//       const res = await fetch(`${API_URL}/api/roadmap`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           name: user?.name,
//           ...formData,
//         }),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Roadmap generation failed");
//       setRoadmapText(data.roadmap || "");
//     } catch (err) {
//       setError(err.message || "Something went wrong while generating the roadmap.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className='min-h-screen w-full'>
//       <Navbar />

//       <Home onGetStarted={handleGetStarted} />

//       {showLogin && !user?.isLoggedIn && (
//         <div ref={loginRef}>
//           <Login onLoginSuccess={handleLoginSuccess} />
//         </div>
//       )}

//       {showInterests && user?.isLoggedIn && (
//         <div ref={interestsRef}>
//           <Interests
//             user={user}
//             onSubmitInterests={handleInterestsSubmit}
//             loading={loading}
//           />
//         </div>
//       )}

//       {showRoadmap && user?.isLoggedIn && (
//         <div ref={roadmapRef}>
//           <Roadmap
//             user={user}
//             interestData={interestData}
//             roadmap={roadmapText}
//             loading={loading}
//             error={error}
//             onRegenerate={() => interestData && handleInterestsSubmit(interestData)}
//           />
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

import React, { useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Interests from "./pages/Interests";
import Roadmap from "./pages/Roadmap";
import { API_URL } from "./api";

const getInitialUser = () => {
  try {
    const saved = localStorage.getItem("raaheeStudent");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

function App() {
  const [user, setUser] = useState(getInitialUser);

  const [showLogin, setShowLogin] = useState(false);
  const [showInterests, setShowInterests] = useState(false);
  const [showRoadmap, setShowRoadmap] = useState(false);

  const [interestData, setInterestData] = useState(null);
  const [roadmapText, setRoadmapText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const homeRef = useRef(null);
  const loginRef = useRef(null);
  const interestsRef = useRef(null);
  const roadmapRef = useRef(null);

  const scrollToSection = (ref) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleNavigate = (section) => {
    if (section === "home") {
      scrollToSection(homeRef);
    } else if (section === "login") {
      setShowLogin(true);
      scrollToSection(loginRef);
    } else if (section === "interests" && user?.isLoggedIn) {
      setShowInterests(true);
      scrollToSection(interestsRef);
    } else if (section === "roadmap" && user?.isLoggedIn) {
      setShowRoadmap(true);
      scrollToSection(roadmapRef);
    }
  };

  const handleGetStarted = () => {
    if (user?.isLoggedIn) {
      setShowInterests(true);
      scrollToSection(interestsRef);
    } else {
      setShowLogin(true);
      scrollToSection(loginRef);
    }
  };

  const handleLoginSuccess = (studentData) => {
    setUser(studentData);
    setShowLogin(false);
    setShowInterests(true);
    scrollToSection(interestsRef);
  };

  const handleLogout = () => {
    localStorage.removeItem("raaheeStudent");
    localStorage.removeItem("raaheeInterests");
    setUser(null);
    setInterestData(null);
    setRoadmapText("");
    setShowLogin(false);
    setShowInterests(false);
    setShowRoadmap(false);
    scrollToSection(homeRef);
  };

  const handleInterestsSubmit = async (formData) => {
    setInterestData(formData);
    setError("");
    setLoading(true);
    setShowRoadmap(true);
    scrollToSection(roadmapRef);

    try {
      const res = await fetch(`${API_URL}/api/roadmap`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: user?.name,
          ...formData,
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
    <div className="min-h-screen w-full overflow-x-hidden bg-cyan-50">
      <Navbar user={user} onNavigate={handleNavigate} onLogout={handleLogout} />

      <div ref={homeRef} className="scroll-mt-16 sm:scroll-mt-20">
        <Home onGetStarted={handleGetStarted} />
      </div>

      {showLogin && !user?.isLoggedIn && (
        <div ref={loginRef} className="scroll-mt-16 sm:scroll-mt-20">
          <Login onLoginSuccess={handleLoginSuccess} />
        </div>
      )}

      {showInterests && user?.isLoggedIn && (
        <div ref={interestsRef} className="scroll-mt-16 sm:scroll-mt-20">
          <Interests
            user={user}
            onSubmitInterests={handleInterestsSubmit}
            loading={loading}
          />
        </div>
      )}

      {showRoadmap && user?.isLoggedIn && (
        <div ref={roadmapRef} className="scroll-mt-16 sm:scroll-mt-20">
          <Roadmap
            user={user}
            interestData={interestData}
            roadmap={roadmapText}
            loading={loading}
            error={error}
            onRegenerate={() =>
              interestData && handleInterestsSubmit(interestData)
            }
            onEditInterests={() => scrollToSection(interestsRef)}
          />
        </div>
      )}
    </div>
  );
}

export default App;