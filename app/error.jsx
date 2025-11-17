"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("An error occurred:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center bg-gray-50 dark:bg-gray-900 p-4">
      <h1 className="text-4xl font-extrabold text-red-600 dark:text-red-500 mb-4">
        Something Went Wrong
      </h1>

      <p className="mt-10 mb-6 text-xl text-gray-700 dark:text-gray-300 max-w-lg">
        {error.message}
      </p>

      <button
        onClick={() => reset()}
        className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-150"
      >
        Try Again (Reset)
      </button>
    </div>
  );
}
