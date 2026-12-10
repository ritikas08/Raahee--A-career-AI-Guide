import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { API_URL } from "../api";

function Login({ onLoginSuccess }) {
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [isSignup, setisSignupMode] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState("");

  const {
    register,
    handleSubmit,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm();

  const handleToggleMode = () => {
    setisSignupMode((prev) => !prev);
   setServerError("");
    setSignupSuccess("");
     clearErrors();
  }

  const onSubmit = async (data) => {
    setServerError("");
    setSignupSuccess("");
    setSubmitting(true);

    try {
      const trimmedName =data.name ? data.name.trim() : "";
      const trimmedEmail = data.email.trim().toLowerCase();

      const endpoint = isSignup
       ?`${API_URL}/api/students/signup` 
       : `${API_URL}/api/students/login`;

      const payload = isSignup
        ? { name: trimmedName, email: trimmedEmail }
        : { email: trimmedEmail };
       

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(
          result.error ||
          result.message
          ||(isSignup ? "Signup failed" : "Login failed"));
      }
      if (isSignup) {
        setisSignupMode(false);
        reset({ name: "", email: "" });
        clearErrors();
        setSignupSuccess("Account created successfully. You can now log in.");
        return; // Exit early after signup success
      }

      const studentData = {
        ...payload,
        ...result.student,
        isLoggedIn: true,
      };

      localStorage.setItem("raaheeStudent", JSON.stringify(studentData));
      onLoginSuccess?.(studentData);
    } catch (err) {
      setServerError(
        err.message || "Something went wrong during login. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="w-full flex justify-center items-center py-8 sm:py-14 px-4 sm:px-6 overflow-x-hidden bg-white">
      <div className="w-full max-w-md mx-auto bg-cyan-50 p-5 sm:p-8 rounded-2xl shadow-md border border-cyan-50">
        <div className="text-center mb-5 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-cyan-950 mb-5">
            {isSignup ? "Sign Up" : " Student Login"}
          </h2>
          <p className="text-sm sm:text-base text-cyan-950">
            {isSignup
              ? "Create your account."
              : "Please login with your registered email."}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          { isSignup && (
           <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-cyan-950 mb-1"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              {...register("name", {
                required: "Please enter your name",
                validate: (val) =>{
                  if(!isSignup) return true; // Skip validation if not in signup mode
                  if (!val|| !val.trim()) return "Please enter a your name";
                return true;
                },
              })}
              className="w-full min-w-0 text-base sm:text-sm px-3.5 py-2.5 border border-cyan-200 rounded-lg bg-white text-cyan-950 focus:outline-none focus:ring-2 focus:ring-cyan-900"
            />
            {errors.name && (
              <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-cyan-950 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              })}
              className="w-full min-w-0 text-base sm:text-sm px-3.5 py-2.5 border border-cyan-200 rounded-lg bg-white text-cyan-950 focus:outline-none focus:ring-2 focus:ring-cyan-900"
            />
            {errors.email && (
              <p className="text-red-600 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {serverError && (
            <p className="text-red-600 text-xs text-center">{serverError}</p>
          )}

          {signupSuccess && (
            <p className="text-emerald-700 text-xs text-center">{signupSuccess}</p>
          )}

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto bg-cyan-950 hover:bg-cyan-800 disabled:opacity-60 text-base sm:text-sm text-white font-medium rounded-lg px-6 py-2.5 sm:py-2.5 shadow-sm transition duration-200 cursor-pointer"
            >
              {submitting ? (isSignup ? "Signing Up..." : "Logging In...") : (isSignup ? "Sign Up" : "Login")}
            </button>
          </div>
        </form>
        <div className="mt-5 text-xs text-center sm:text-sm text-cyan-950 ">
          {isSignup ? (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={handleToggleMode}
                className="text-cyan-950 hover:text-cyan-700 font-semibold cursor-pointer"
              >
                Login
              </button>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <button
                type="button"
                onClick={handleToggleMode}
                className="text-cyan-950 hover:text-cyan-700 font-semibold cursor-pointer"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Login;

