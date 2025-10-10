// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Get saved users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Find the user
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      // Use console instead of alert in tests, but keep alert for manual usage if you want:
      if (typeof window !== "undefined" && window.alert) {
        // optional: comment out next line to avoid jsdom warnings in tests
        // alert("Login successful!");
      }
      navigate("/app");
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f1724] text-white px-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center gap-4 mb-6">
          <Logo size={72} />
          <h1 className="text-3xl font-extrabold">MindStride Login</h1>
        </div>

        <form
          onSubmit={handleLogin}
          className="bg-[#0b1220] border border-[#1f2937] p-8 rounded-xl shadow-lg"
        >
          <label className="block text-sm mb-2 text-gray-300">Username</label>
          <input
            aria-label="username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mb-4 px-3 py-2 rounded-md bg-[#0f1a26] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <label className="block text-sm mb-2 text-gray-300">Password</label>
          <input
            aria-label="password"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 px-3 py-2 rounded-md bg-[#0f1a26] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />

          {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 rounded-md bg-gradient-to-r from-cyan-500 to-purple-500 font-semibold hover:opacity-95 transition"
          >
            Login
          </button>

          <p className="mt-4 text-center text-sm text-gray-400">
            Don't have an account?{" "}
            <a href="/signup" className="text-cyan-300 hover:underline">
              Sign up
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
