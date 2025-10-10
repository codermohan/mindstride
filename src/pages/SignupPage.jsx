// src/pages/SignupPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";

function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save user locally (simple demo)
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ username: email.split("@")[0], email, password, name });
    localStorage.setItem("users", JSON.stringify(users));
    // optional redirect
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f1724] text-white px-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center gap-4 mb-6">
          <Logo size={72} />
          <h2 className="text-2xl font-extrabold">Create a MindStride Account</h2>
        </div>

        <div className="bg-[#0b1220] border border-[#1f2937] p-8 rounded-xl shadow-lg">
          <form onSubmit={handleSubmit}>
            <label className="block text-sm mb-2 text-gray-300">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 mb-4 rounded-md bg-[#0f1a26] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <label className="block text-sm mb-2 text-gray-300">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 mb-4 rounded-md bg-[#0f1a26] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <label className="block text-sm mb-2 text-gray-300">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mb-6 rounded-md bg-[#0f1a26] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <button
              type="submit"
              className="w-full py-2 rounded-md bg-gradient-to-r from-purple-500 to-pink-500 font-semibold hover:opacity-95 transition"
            >
              Sign Up
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link to="/login" className="text-cyan-300 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
