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

    // optional: avoid duplicate emails
    if (users.some((u) => u.email === email)) {
      // you might want to show an error message instead of alert
      console.warn("User already exists:", email);
      // simple feedback: navigate to login
      navigate("/login");
      return;
    }

    const newUser = {
      username: email.split("@")[0],
      email,
      password,
      name,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    console.log("User registered:", newUser.username);

    // optional: redirect to login page after signup
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f1724] text-white px-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center gap-3 mb-6">
          <Logo size={88} className="mb-1" brainColor="#e04b4b" boltColor="#ffd166" />
          <h2 className="text-2xl font-extrabold">Create a MindStride Account</h2>
          <p className="text-sm text-gray-300 text-center max-w-xs">
            Learn a little every day — small bits, big progress.
          </p>
        </div>

        <div className="bg-[#0b1220] border border-[#1f2937] p-8 rounded-xl shadow-lg">
          <form onSubmit={handleSubmit}>
            <label className="block text-sm mb-2 text-gray-300" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 mb-4 rounded-md bg-[#0f1a26] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />

            <label className="block text-sm mb-2 text-gray-300" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 mb-4 rounded-md bg-[#0f1a26] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />

            <label className="block text-sm mb-2 text-gray-300" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mb-6 rounded-md bg-[#0f1a26] border border-[#172029] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />

            <button
              type="submit"
              className="w-full py-2 rounded-md bg-gradient-to-r from-[#17c3b2] via-[#8b5cf6] to-[#ef4444] font-semibold hover:opacity-95 transition"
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
