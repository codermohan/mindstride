// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
      // console is safer in tests; alert causes jsdom "not implemented" warnings.
      // If you want the popup in manual runs, uncomment below:
      // if (typeof window !== "undefined" && window.alert) window.alert("Login successful!");
      console.log("Login successful:", user.username);
      navigate("/app");
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1420] text-white px-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center gap-3 mb-6">
          <Logo size={88} className="mb-1" brainColor="#e04b4b" boltColor="#ffd166" />
          <h1 className="text-3xl font-extrabold">MindStride</h1>
          <p className="text-sm text-gray-300 text-center max-w-xs">
            Learn a little every day — small bits, big progress.
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="bg-[#0f1724] border border-[#1f2937] p-8 rounded-xl shadow-lg"
        >
          <label className="block text-sm mb-2 text-gray-300">Username</label>
          <input
            aria-label="username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mb-4 px-3 py-2 rounded-md bg-[#0b1220] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            autoComplete="username"
          />

          <label className="block text-sm mb-2 text-gray-300">Password</label>
          <input
            aria-label="password"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 px-3 py-2 rounded-md bg-[#0b1220] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            autoComplete="current-password"
          />

          {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 rounded-md bg-gradient-to-r from-[#17c3b2] via-[#8b5cf6] to-[#ef4444] font-semibold hover:opacity-95 transition"
          >
            Login
          </button>

          <p className="mt-4 text-center text-sm text-gray-400">
            Don't have an account?{" "}
            <Link to="/signup" className="text-cyan-300 hover:underline">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
