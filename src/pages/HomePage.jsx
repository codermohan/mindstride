// src/pages/HomePage.jsx
import React from "react";
import Logo from "../components/Logo";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
      <div className="max-w-lg w-full text-center">
        <div className="mb-6 flex items-center justify-center">
          {/* Logo component - color applied via className (if Logo accepts it), otherwise it will still render */}
          <Logo size={72} className="text-red-500" />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">
          Welcome to MindStride
        </h1>

        <p className="text-gray-300 mb-8 text-center leading-relaxed">
          Learn something new every day with bite-sized insights from books, podcasts, and videos.
          Focused, fast and powered by AI to keep your learning on track.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link
            to="/login"
            aria-label="Log in"
            className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl shadow-lg hover:from-cyan-600 hover:to-purple-600 transition-all"
          >
            Log In
          </Link>

          <Link
            to="/signup"
            aria-label="Sign up"
            className="px-6 py-2 bg-gray-800 border border-gray-700 text-white rounded-xl hover:bg-gray-700 transition-all"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
