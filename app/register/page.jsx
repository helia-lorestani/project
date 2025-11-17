"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { registerUserAction } from "../../actions/auth";

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [message, setMessage] = useState(null);

  const onSubmit = async (data) => {
    setMessage(null);

    const result = await registerUserAction(data);

    if (result.success) {
      setMessage({ type: "success", text: result.message });
      reset();
    } else {
      setMessage({ type: "error", text: result.message });
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-[#1e293b] rounded-xl shadow-2xl text-white mt-10">
      <h2 className="text-3xl font-bold text-center text-teal-400 mb-6">
        User Registration
      </h2>

      {message && (
        <div
          className={`p-3 mb-4 rounded ${
            message.type === "success"
              ? "bg-green-500/20 text-green-300 border border-green-500"
              : "bg-red-500/20 text-red-300 border border-red-500"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            })}
            className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-[#0f172a] focus:ring-teal-500 focus:border-teal-500"
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            type="password"
            id="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-[#0f172a] focus:ring-teal-500 focus:border-teal-500"
          />
          {errors.password && (
            <p className="text-red-400 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-1">
            Username (Optional)
          </label>
          <input
            type="text"
            id="username"
            {...register("username")}
            className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-[#0f172a] focus:ring-teal-500 focus:border-teal-500"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-2.5 px-4 rounded-lg font-semibold transition duration-300 ${
            isSubmitting
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-teal-600 hover:bg-teal-500"
          }`}
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
