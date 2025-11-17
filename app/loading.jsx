"use client";

import React from "react";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50 dark:bg-gray-900 text-white">
      <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-teal-500 mb-4"></div>

      <p className="text-lg text-gray-700 dark:text-gray-300">Loading...</p>
    </div>
  );
}
