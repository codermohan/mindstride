import React, { useEffect } from "react";
import { setupDemoUser } from "./utils/setupDemoUser";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProfilePage from "./pages/ProfilePage";
import AnalyticsPage from "./pages/AnalyticsPage";
import DailyChallengePage from "./pages/DailyChallengePage";
import BookmarksPage from "./pages/BookmarksPage";
import QuizPage from "./pages/QuizPage";
import CourseReviewsPage from "./pages/CourseReviewsPage";
import CertificatesPage from "./pages/CertificatesPage";
// Main App
import MindStrideApp from "./components/MindStrideApp";


const App = () => {
  // Ensures your demo account (Nmvk / Pwd@99) exists in localStorage
  useEffect(() => {
    setupDemoUser();
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        {/* Main App Route */}
        <Route path="/app" element={<MindStrideApp />} />
        
        {/* User Pages */}
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/challenges" element={<DailyChallengePage />} />
        <Route path="/bookmarks" element={<BookmarksPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/reviews" element={<CourseReviewsPage />} />
        <Route path="/certificates" element={<CertificatesPage />} />
      </Routes>
    </Router>
  );
};

export default App;
