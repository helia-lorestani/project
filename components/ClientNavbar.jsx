"use client";

import Link from "next/link";
import { useSelector } from "react-redux";

const ClientNavbar = () => {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const accentColor = "text-teal-400";

  return (
    <header className="fixed w-full z-10 bg-gray-700">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/" className={`${accentColor} text-3xl font-bold`}>
          🌊
        </Link>

        <div className="flex items-center space-x-6 text-gray-200">
          <Link href="/cart" className="relative hover:text-accent transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-teal-600 rounded-full">
                {totalQuantity > 99 ? "99+" : totalQuantity}
              </span>
            )}
          </Link>
          <Link href="/register">
            <div className="w-8 h-8 rounded-full bg-gray-500 cursor-pointer flex justify-center ">
              <svg
                className="w-7 h-7 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2 9a4 4 0 0 0-4 4v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1a4 4 0 0 0-4-4h-4Z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default ClientNavbar;
