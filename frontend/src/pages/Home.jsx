import React from "react";

const Home = ({ onGetStarted }) => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100dvh-4rem)] bg-white overflow-hidden px-4 sm:px-6 text-center">
      {/* Background Image Layer */}
      <div
        className="opacity-30 absolute inset-0  bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: "url('/images/download.jpeg')",
          backgroundSize: "contain",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
         }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col items-center justify-start max-w-3xl mt-8 sm:mt-14 pb-4 sm:pb-6">
        <h1 className="italic font-bold text-3xl sm:text-4xl md:text-5xl text-cyan-950 leading-tight">
          Welcome to <strong className="not-italic">Raahee</strong>
        </h1>

        <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-cyan-900 mt-2 sm:mt-3">
          Sahi Rasta, Sahi Manzil
        </h2>

        <p className="text-sm sm:text-base md:text-lg max-w-2xl text-cyan-950 font-sans pt-4 leading-relaxed">
          Standing at the crossroads after class 12th? You don&apos;t need to
          feel lost in endless advice anymore.{" "}
          <strong>
            Raahee brings private and government sector options together in one
            place — powered by AI
          </strong>{" "}
          to turn your interests into a clear, personalized roadmap towards your
          future. No more confusion, no more stress.
        </p>

        <button
          type="button"
          onClick={onGetStarted}
          className="w-full sm:w-auto bg-cyan-950 text-white font-medium px-8 py-3.5 rounded-lg mt-7 hover:bg-cyan-800 transition duration-300 cursor-pointer shadow-md"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Home;