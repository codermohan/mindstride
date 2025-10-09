import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-indigo-50 to-purple-100">
      <h1 className="text-4xl font-bold text-purple-700 mb-4">Welcome to MindStride</h1>
      <p className="text-gray-700 mb-6 text-center px-4">
        Learn something new every day with bite-sized insights from books, podcasts, and videos.
      </p>
      <div className="space-x-4">
        <Link
          to="/login"
          className="px-6 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-all"
        >
          Log In
        </Link>
        <Link
          to="/signup"
          className="px-6 py-2 bg-white text-purple-700 border border-purple-600 rounded-xl hover:bg-purple-50 transition-all"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
