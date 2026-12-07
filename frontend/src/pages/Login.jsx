// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import {API_URL} from "../api";

// function Login({ onLoginSuccess }) {
//   const [submitting, setSubmitting] = useState(false);
//   const [serverError, setServerError] = useState("");

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   const onSubmit = async (data) => {
//     setServerError("");
//     setSubmitting(true);

//     try {
//       const res = await fetch(`${API_URL}/api/students/login`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ name: data.name, email: data.email }),
//       });

//       const result = await res.json();
//       if (!res.ok) {
//         throw new Error(result.error || "Login failed");
//       }

//       onLoginSuccess?.(result.student);
//     } catch (err) {
//       setServerError(err.message || "Something went wrong during login. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <section className="flex justify-center items-center py-12 px-4 sm:px-6 bg-cyan-50">
//       <div className="w-full max-w-md bg-cyan-100 p-5 sm:p-8 rounded-2xl shadow-md border border-cyan-200">
//         <div className="text-center mb-6">
//           <h1 className="text-2xl font-bold text-cyan-950">Student Login</h1>
//         </div>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <div>
//             <label htmlFor="name" className="block text-sm font-medium text-black mb-1">
//               Name
//             </label>
//             <input
//               id="name"
//               type="text"
//               placeholder="Enter your full name"
//               {...register("name", { required: "Please enter your name" })}
//               className="w-full text-base sm:text-sm px-4 py-2.5 border border-cyan-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-cyan-900"
//             />
//             {errors.name && (
//               <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>
//             )}
//           </div>

//           <div>
//             <label htmlFor="email" className="block text-sm font-medium text-black mb-1">
//               Email
//             </label>
//             <input
//               id="email"
//               type="email"
//               placeholder="Enter your email"
//               {...register("email", { required: "Email is required" })}
//               className="w-full px-4 py-2.5 border border-cyan-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-cyan-900"
//             />
//             {errors.email && (
//               <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
//             )}
//           </div>

//           {serverError && (
//             <p className="text-red-600 text-xs text-center">{serverError}</p>
//           )}

//           <div className="flex justify-center pt-2">
//             <button
//               type="submit"
//               disabled={submitting}
//               className="bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-base sm:text-sm text-white font-medium rounded-lg px-6 py-2.5 shadow-sm transition duration-200 cursor-pointer"
//             >
//               {submitting ? "Logging in..." : "Submit"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </section>
//   );
// }

// export default Login;

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { API_URL } from "../api";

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
      const payload = {
        name: data.name.trim(),
        email: data.email.trim(),
      };

      const res = await fetch(`${API_URL}/api/students/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Login failed");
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
    <section className="w-full flex justify-center items-center py-8 sm:py-14 px-4 sm:px-6 overflow-x-hidden bg-cyan-50">
      <div className="w-full max-w-md mx-auto bg-cyan-100 p-5 sm:p-8 rounded-2xl shadow-md border border-cyan-200">
        <div className="text-center mb-5 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-cyan-950 mb-5">
            Student Login
          </h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                validate: (val) =>
                  val.trim().length > 0 || "Please enter a valid name",
              })}
              className="w-full min-w-0 text-base sm:text-sm px-3.5 py-2.5 border border-cyan-200 rounded-lg bg-white text-cyan-950 focus:outline-none focus:ring-2 focus:ring-cyan-900"
            />
            {errors.name && (
              <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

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

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto bg-cyan-950 hover:bg-cyan-800 disabled:opacity-60 text-base sm:text-sm text-white font-medium rounded-lg px-6 py-2.5 sm:py-2.5 shadow-sm transition duration-200 cursor-pointer"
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


