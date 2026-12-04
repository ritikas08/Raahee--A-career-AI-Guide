import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {API_URL} from "../api";

function Login({ onLoginSuccess }) {
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setServerError("");
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/api/students/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email }),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Login failed");
      }

      onLoginSuccess?.(result.student);
    } catch (err) {
      setServerError(err.message || "Something went wrong during login. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="flex justify-center items-center py-12 px-4 bg-cyan-50">
      <div className="w-full max-w-md bg-cyan-100 p-8 rounded-2xl shadow-md border border-cyan-200">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-cyan-950">Student Login</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-black mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              {...register("name", { required: "Please enter your name" })}
              className="w-full px-4 py-2.5 border border-cyan-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-cyan-900"
            />
            {errors.name && (
              <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-black mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: "Email is required" })}
              className="w-full px-4 py-2.5 border border-cyan-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-cyan-900"
            />
            {errors.email && (
              <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {serverError && (
            <p className="text-red-600 text-xs text-center">{serverError}</p>
          )}

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white font-medium rounded-lg px-6 py-2.5 shadow-sm transition duration-200 cursor-pointer"
            >
              {submitting ? "Logging in..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Login;


