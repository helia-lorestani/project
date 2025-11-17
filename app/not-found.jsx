import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center bg-gray-900 text-white p-6">
      <h1 className="text-7xl font-extrabold text-teal-500 mb-4">404</h1>
      <h2 className="text-3xl font-semibold mb-6">Page Not Found</h2>
      <p className="text-gray-400 mb-8 max-w-md">
        we couldn't find the page you were looking for. Please check the address
        or return to the homepage.
      </p>
      <Link
        href="/"
        className="bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300 shadow-lg"
      >
        Go Back Home
      </Link>
    </div>
  );
}
