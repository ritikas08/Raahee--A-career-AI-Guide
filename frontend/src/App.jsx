// import React from 'react'
// import Navbar from './components/Navbar'
// import Home from './pages/Home'
// import Login from './pages/Login'
// import Interests from './pages/Interests'
// import Roadmap from './pages/Roadmap'
// import { Routes,Route} from 'react-router-dom'


// function App() {
//   return (
//     <div>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/interests" element={<Interests />} />
//         <Route path="/roadmap" element={<Roadmap />} />


//       </Routes>
    
    
//     </div>
//   )
// }

// export default App
import React from "react";
import  { useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Interests from "./pages/Interests";
import Roadmap from "./pages/Roadmap";

function App() {
  const [user, setUser] = useState(null);

  const [showLogin, setShowLogin] = useState(false);
  const [showInterests, setShowInterests] = useState(false);
  const [showRoadmap, setShowRoadmap] = useState(false);

  const [interestData, setInterestData] = useState(null);
  const [roadmapText, setRoadmapText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loginRef = useRef(null);
  const interestsRef = useRef(null);
  const roadmapRef = useRef(null);

  const scrollToSection = (ref) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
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

  const handleInterestsSubmit = async (formData) => {
    setInterestData(formData);
    setError("");
    setLoading(true);
    setShowRoadmap(true);
    scrollToSection(roadmapRef);

    try {
      const res = await fetch("http://localhost:5000/api/roadmap", {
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
      setError(err.message || "Something went wrong while generating the roadmap.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />

      <Home onGetStarted={handleGetStarted} />

      {showLogin && !user?.isLoggedIn && (
        <div ref={loginRef}>
          <Login onLoginSuccess={handleLoginSuccess} />
        </div>
      )}

      {showInterests && user?.isLoggedIn && (
        <div ref={interestsRef}>
          <Interests
            user={user}
            onSubmitInterests={handleInterestsSubmit}
            loading={loading}
          />
        </div>
      )}

      {showRoadmap && user?.isLoggedIn && (
        <div ref={roadmapRef}>
          <Roadmap
            user={user}
            interestData={interestData}
            roadmap={roadmapText}
            loading={loading}
            error={error}
            onRegenerate={() => interestData && handleInterestsSubmit(interestData)}
          />
        </div>
      )}
    </div>
  );
}

export default App;