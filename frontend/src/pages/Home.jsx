import React from "react";
import { Link } from "react-router-dom";

const Home = ({onGetStarted}) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-cyan-50 text-white " 
    > 
    <div
    className="opacity-30 absolute inset-0 bg-cover bg-center pointer-events-none"
    style={{ backgroundImage: "url('./images/download.jpeg')", backgroundSize: "contain", backgroundPosition: "center" }}></div>
 <div className="flex flex-col items-center justify-center h-screen text-white">
      
      <h1 className="font-style: italic  font-weight: bold pt-20 text-5xl text-cyan-950">Welcome to <strong className="font-style:normal">Raahee</strong></h1>
      <h2 className="text-xl font-medium text-cyan-900 pt-4">Sahi Rasta, Sahi Manzil</h2>
      <p className="text-lg  max-w-2xl text-cyan-950 font-sans pt-4">Standing at the crossroads after class 12th?
        You don't need to feel lost in endless advice anymore.<strong> Raahee brings private and government sector 
        options together in one place-- powered by AI </strong>to turn your interests into a clear, personalized roadmap towards your future.
         No more confusion, no more stress.
      </p>
    
      <button type="button" to="/login" onClick={onGetStarted} className="bg-cyan-950 text-white px-6 py-3 rounded-lg mt-6 hover:bg-cyan-800 transition duration-300">Get Started</button>

</div>
</div>
  );
};

export default Home;