import React, { useEffect } from "react";
import { setupDemoUser } from "./utils/setupDemoUser";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import MindStrideApp from "./components/MindStrideApp";

const App = () => {
  // ensures your demo account (Nmvk / Pwd@99) exists in localStorage
  useEffect(() => {
    setupDemoUser();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/app" element={<MindStrideApp />} />
      </Routes>
    </Router>
  );
};

export default App;
