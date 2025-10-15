import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark } from "lucide-react";
//import SbbbearchFilter from './SearchFilter';
import SearchFilter from "./SearchFilter";

import { 
  Bell, Brain, BookOpen, TrendingUp, Star, Zap, CheckCircle, X, 
  LogOut, Crown, PlayCircle, FastForward, Trophy, BarChart3, User, Award 
} from 'lucide-react';

const MindStrideApp = () => {
  const navigate = useNavigate();
  
  // Learning content database
  const learningContent = [
    { id: 1, title: 'JavaScript Essentials', category: 'Programming', duration: '5 min', difficulty: 'Beginner', content: 'Master variables, functions, and ES6+ features in bite-sized lessons' },
    { id: 2, title: 'CSS Mastery', category: 'Web Design', duration: '4 min', difficulty: 'Beginner', content: 'Learn flexbox, grid, and modern CSS techniques' },
    { id: 3, title: 'Git & GitHub Flow', category: 'DevOps', duration: '4 min', difficulty: 'Beginner', content: 'Version control essentials for collaboration' },
    { id: 4, title: 'HTML5 Deep Dive', category: 'Web Design', duration: '3 min', difficulty: 'Beginner', content: 'Semantic elements and accessibility best practices' },
    { id: 5, title: 'React Hooks Mastery', category: 'Programming', duration: '7 min', difficulty: 'Advanced', content: 'useState, useEffect, useContext, and custom hooks' },
    { id: 6, title: 'Node.js APIs', category: 'Backend', duration: '8 min', difficulty: 'Intermediate', content: 'Build RESTful APIs with Express and MongoDB' },
    { id: 7, title: 'Docker Fundamentals', category: 'DevOps', duration: '6 min', difficulty: 'Intermediate', content: 'Containerization and deployment strategies' },
    { id: 8, title: 'System Design', category: 'Architecture', duration: '10 min', difficulty: 'Advanced', content: 'Scalable system patterns and best practices' },
    { id: 9, title: 'Machine Learning Intro', category: 'AI/ML', duration: '9 min', difficulty: 'Intermediate', content: 'Neural networks and deep learning basics' },
    { id: 10, title: 'Cloud Architecture', category: 'Cloud', duration: '8 min', difficulty: 'Advanced', content: 'AWS, Azure, and GCP design patterns' },
    { id: 11, title: 'GraphQL Modern APIs', category: 'Backend', duration: '7 min', difficulty: 'Intermediate', content: 'Query language for APIs' },
    { id: 12, title: 'Kubernetes Basics', category: 'DevOps', duration: '9 min', difficulty: 'Advanced', content: 'Container orchestration at scale' },
    { id: 13, title: 'TypeScript Pro', category: 'Programming', duration: '6 min', difficulty: 'Intermediate', content: 'Type safety for JavaScript projects' },
    { id: 14, title: 'Python for Data', category: 'Programming', duration: '7 min', difficulty: 'Beginner', content: 'Pandas, NumPy, and data analysis' },
    { id: 15, title: 'Cybersecurity 101', category: 'Security', duration: '8 min', difficulty: 'Intermediate', content: 'Web security and ethical hacking' },
  ];

  const [user, setUser] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [filteredCourses, setFilteredCourses] = useState(learningContent);
  const [notifications, setNotifications] = useState([]);
  const [userProgress, setUserProgress] = useState({});
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const [adCountdown, setAdCountdown] = useState(5);
  const [bookmarks, setBookmarks] = useState([]); // ADD THIS STATE

  // Load bookmarks when user changes
  useEffect(() => {
    if (user) {
      const savedBookmarks = JSON.parse(localStorage.getItem(`bookmarks_${user.username}`) || '[]');
      setBookmarks(savedBookmarks);
    }
  }, [user]);

  // AI Pattern Learning System
  useEffect(() => {
    if (user) {
      const storedPatterns = JSON.parse(localStorage.getItem(`userPatterns_${user.email}`) || '{}');
      const preferences = analyzeUserPatterns(storedPatterns);
      generateAIRecommendations(preferences);
      generateNotifications();
    }
  }, [user, userProgress]);

  const analyzeUserPatterns = (patterns) => {
    const categories = {};
    Object.values(patterns).forEach(course => {
      categories[course.category] = (categories[course.category] || 0) + 1;
    });
    return categories;
  };

  const generateAIRecommendations = (preferences) => {
    const topCategory = Object.keys(preferences).sort((a, b) => preferences[b] - preferences[a])[0];
    
    const recommended = learningContent
      .filter(course => !userProgress[course.id]?.completed)
      .sort((a, b) => {
        if (a.category === topCategory && b.category !== topCategory) return -1;
        if (b.category === topCategory && a.category !== topCategory) return 1;
        return 0;
      })
      .slice(0, 3);
    
    setAiRecommendations(recommended);
  };

  const generateNotifications = () => {
    const notifs = [];
    
    if (user?.plan === 'premium') {
      notifs.push(
        { id: 1, text: 'New advanced course: System Design Patterns 🎯', type: 'new' },
        { id: 2, text: 'Daily streak maintained! Keep going 🔥', type: 'achievement' },
        { id: 3, text: 'AI Insight: Complete your Machine Learning module', type: 'ai' },
        { id: 4, text: 'Industry update: React 19 released with new features', type: 'tech' }
      );
    } else {
      notifs.push(
        { id: 1, text: 'Complete a lesson today to maintain your streak! 📚', type: 'reminder' },
        { id: 2, text: 'Go ad-free for just $5/month 🚀', type: 'upgrade' }
      );
    }
    
    setNotifications(notifs);
  };

  const handleLogin = (email, plan) => {
    const userData = { email, plan, name: email.split('@')[0], username: email.split('@')[0] };
    setUser(userData);
    const savedProgress = JSON.parse(localStorage.getItem(`progress_${email}`) || '{}');
    setUserProgress(savedProgress);
  };

  const showAdBeforeContent = () => {
    if (user.plan === 'free') {
      setShowAd(true);
      setAdCountdown(5);
      const interval = setInterval(() => {
        setAdCountdown(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const skipAd = () => {
    setShowAd(false);
    setAdCountdown(5);
  };

  // BOOKMARK FUNCTIONS - MOVED TO CORRECT LOCATION
  const toggleBookmark = (courseId) => {
    if (!user) return;

    const isBookmarked = bookmarks.some(b => b.courseId === courseId);
    let updatedBookmarks;

    if (isBookmarked) {
      updatedBookmarks = bookmarks.filter(b => b.courseId !== courseId);
    } else {
      updatedBookmarks = [...bookmarks, { 
        courseId, 
        bookmarkedAt: new Date().toISOString() 
      }];
    }

    setBookmarks(updatedBookmarks);
    localStorage.setItem(`bookmarks_${user.username}`, JSON.stringify(updatedBookmarks));
  };

  const isBookmarked = (courseId) => {
    return bookmarks.some(b => b.courseId === courseId);
  };

  const completeCourse = (courseId) => {
    const course = learningContent.find(c => c.id === courseId);
    
    const newProgress = {
      ...userProgress,
      [courseId]: { completed: true, date: new Date().toISOString(), ...course }
    };
    
    setUserProgress(newProgress);
    localStorage.setItem(`progress_${user.email}`, JSON.stringify(newProgress));
    localStorage.setItem(`userPatterns_${user.email}`, JSON.stringify(newProgress));
    setSelectedCourse(null);
  };

  const upgradeToPremium = (plan) => {
    setUser({ ...user, plan: 'premium', subscriptionType: plan });
    setShowUpgrade(false);
  };

  // Ad Display Modal
  if (showAd) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-gray-900 rounded-2xl p-8 border border-gray-800 text-center">
          <PlayCircle className="w-20 h-20 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Advertisement</h2>
          <p className="text-gray-400 mb-6">Support free learning by watching this ad</p>
          
          <div className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl p-12 mb-6 border border-purple-500/30">
            <h3 className="text-xl font-bold text-white mb-2">Sample Ad Space</h3>
            <p className="text-gray-300">Your advertisement would appear here</p>
          </div>
          
          {adCountdown > 0 ? (
            <div className="text-gray-400">
              Continue in <span className="text-cyan-400 font-bold text-2xl">{adCountdown}</span> seconds...
            </div>
          ) : (
            <button
              onClick={skipAd}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
            >
              <FastForward className="w-5 h-5" />
              Continue to Lesson
            </button>
          )}
          
          <button
            onClick={() => setShowUpgrade(true)}
            className="mt-4 text-purple-400 hover:text-purple-300 text-sm"
          >
            Remove ads forever - Go Premium
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="relative">
                <Brain className="w-16 h-16 text-cyan-400" />
                <Zap className="w-8 h-8 text-purple-500 absolute -top-2 -right-2" />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-white mb-2">MindStride</h1>
            <p className="text-xl text-cyan-400 font-semibold mb-2">One step ahead</p>
            <p className="text-gray-400">AI-powered micro-learning for busy professionals</p>
          </div>
          
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <h2 className="text-2xl font-bold text-white mb-6">Start Learning Today</h2>
            
            <div className="space-y-4">
              <button
                onClick={() => handleLogin('demo@free.com', 'free')}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all transform hover:scale-105"
              >
                Start Free with Ads
              </button>
              
              <button
                onClick={() => handleLogin('demo@premium.com', 'premium')}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Crown className="w-5 h-5" />
                Try Premium Free
              </button>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-800">
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Free:</strong>
                    <span className="text-gray-400"> All courses with ads</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Crown className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Premium:</strong>
                    <span className="text-gray-400"> Ad-free experience</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-purple-500/20">
                <p className="text-center text-sm">
                  <span className="text-white font-semibold">$5/month</span>
                  <span className="text-gray-400"> or </span>
                  <span className="text-purple-400 font-semibold">$30/year</span>
                  <span className="text-gray-400"> (Save $30!)</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const completedCount = Object.keys(userProgress).filter(id => userProgress[id]?.completed).length;
  const totalCount = learningContent.length;
  const progressPercentage = (completedCount / totalCount) * 100;

  if (selectedCourse) {
    return (
      <div className="min-h-screen bg-black text-white p-4">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => setSelectedCourse(null)}
            className="mb-6 text-cyan-400 hover:text-cyan-300 flex items-center gap-2"
          >
            <X className="w-5 h-5" />
            Back to Dashboard
          </button>
          
          {user.plan === 'free' && (
            <div className="mb-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <PlayCircle className="w-5 h-5 text-yellow-400" />
                <span className="text-sm text-gray-300">Ad-supported content</span>
              </div>
              <button
                onClick={() => setShowUpgrade(true)}
                className="text-xs bg-purple-500 hover:bg-purple-600 px-3 py-1 rounded-lg transition-colors"
              >
                Remove Ads
              </button>
            </div>
          )}
          
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-purple-400 text-sm font-semibold">{selectedCourse.category}</span>
                <h1 className="text-3xl font-bold text-white mt-2">{selectedCourse.title}</h1>
              </div>
              <span className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full text-sm font-semibold">
                {selectedCourse.difficulty}
              </span>
            </div>
            
            <div className="flex items-center gap-6 text-gray-400 mb-8">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                {selectedCourse.duration}
              </span>
            </div>
            
            <div className="bg-black rounded-xl p-6 mb-6 border border-gray-800">
              <h2 className="text-xl font-bold text-white mb-4">What You'll Learn</h2>
              <p className="text-gray-300 leading-relaxed mb-6">{selectedCourse.content}</p>
              
              <div className="p-4 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-lg border border-purple-500/20">
                <p className="text-sm text-gray-300">
                  <strong className="text-cyan-400">AI Insight:</strong> Based on your learning patterns, 
                  this {selectedCourse.difficulty.toLowerCase()} course in {selectedCourse.category} matches your goals. 
                  You're building a strong foundation!
                </p>
              </div>
            </div>
            
            <div className="space-y-3">
  {/* Complete Course Button */}
  <button
    onClick={() => {
      showAdBeforeContent();
      setTimeout(() => completeCourse(selectedCourse.id), user.plan === 'free' ? 5000 : 0);
    }}
    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
  >
    <CheckCircle className="w-5 h-5" />
    {user.plan === 'free' ? 'Watch Ad & Complete' : 'Mark as Completed'}
  </button>

  {/* Quiz & Review Buttons */}
  <div className="flex gap-3">
    <button
      onClick={() => navigate('/quiz', { 
        state: { courseId: selectedCourse.id, courseName: selectedCourse.title } 
      })}
      className="flex-1 bg-purple-500 hover:bg-purple-600 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
    >
      <Brain className="w-5 h-5" />
      Take Quiz
    </button>
    
    <button
      onClick={() => navigate('/reviews', { 
        state: { courseId: selectedCourse.id, courseName: selectedCourse.title } 
      })}
      className="flex-1 bg-cyan-500 hover:bg-cyan-600 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
    >
      <Star className="w-5 h-5" />
      Reviews
    </button>
  </div>
</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative cursor-pointer" onClick={() => navigate('/app')}>
                <Brain className="w-8 h-8 text-cyan-400" />
                <Zap className="w-4 h-4 text-purple-500 absolute -top-1 -right-1" />
              </div>
              <div>
                <h1 className="text-2xl font-bold cursor-pointer" onClick={() => navigate('/app')}>
                  MindStride
                </h1>
                <p className="text-xs text-cyan-400">One step ahead</p>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="hidden md:flex items-center gap-2">
              <button
                onClick={() => navigate('/app')}
                className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm"
              >
                <BookOpen className="w-4 h-4" />
                Courses
              </button>
              <button
                onClick={() => navigate('/bookmarks')}
                className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm"
              >
                <Bookmark className="w-4 h-4 text-yellow-400" />
                Bookmarks
              </button>
              <button
                onClick={() => navigate('/challenges')}
                className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm"
              >
                <Trophy className="w-4 h-4 text-yellow-400" />
                Challenges
              </button>
              <button
                onClick={() => navigate('/analytics')}
                className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm"
              >
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                Analytics
              </button>
              <button
                onClick={() => navigate('/profile')}
                className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm"
              >
                <User className="w-4 h-4 text-purple-400" />
                Profile
              </button>
			  <button
				onClick={() => navigate('/certificates')}
				className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm">
				<Award className="w-4 h-4 text-yellow-400" />
				Certificates
			</button>
            </nav>
            
            <div className="flex items-center gap-4">
              {user.plan === 'free' && (
                <button
                  onClick={() => setShowUpgrade(true)}
                  className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  <Crown className="w-4 h-4" />
                  Go Premium
                </button>
              )}
              
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Bell className="w-6 h-6" />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
                )}
              </button>
              
              <button
                onClick={() => navigate('/profile')}
                className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center font-bold hover:scale-110 transition-transform"
              >
                {user.name?.charAt(0).toUpperCase()}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Notifications Panel */}
      {showNotifications && (
        <div className="fixed top-20 right-4 w-80 bg-gray-900 rounded-xl border border-gray-800 shadow-2xl z-50 p-4">
          <h3 className="font-bold text-lg mb-4">Notifications</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {notifications.map(notif => (
              <div key={notif.id} className="p-3 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors">
                <p className="text-sm text-gray-300">{notif.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upgrade Modal */}
      {showUpgrade && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl p-8 max-w-md w-full border border-gray-800">
            <button
              onClick={() => setShowUpgrade(false)}
              className="float-right text-gray-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="text-center mb-6">
              <Crown className="w-16 h-16 text-purple-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-2">Go Premium</h2>
              <p className="text-gray-400">Learn without interruptions</p>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>100% ad-free experience</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Access all 15+ courses instantly</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Enhanced AI recommendations</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Tech industry updates</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Offline learning mode</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => upgradeToPremium('yearly')}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all relative overflow-hidden group"
              >
                <div className="absolute top-2 right-2 bg-green-500 text-xs px-2 py-1 rounded-full font-bold">
                  SAVE $30
                </div>
                <div className="text-lg font-bold">$30/year</div>
                <div className="text-sm opacity-90">Just $2.50/month</div>
              </button>
              
              <button
                onClick={() => upgradeToPremium('monthly')}
                className="w-full bg-gray-800 text-white py-4 rounded-xl font-semibold hover:bg-gray-700 transition-all"
              >
                <div className="text-lg font-bold">$5/month</div>
                <div className="text-sm opacity-70">Billed monthly</div>
              </button>
            </div>
            
            <p className="text-center text-xs text-gray-500 mt-4">
              Cancel anytime • No hidden fees
            </p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Ad Banner for Free Users */}
        {user.plan === 'free' && (
          <div className="mb-6 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <PlayCircle className="w-6 h-6 text-purple-400" />
              <div>
                <p className="text-sm font-semibold text-white">Learning with ads</p>
                <p className="text-xs text-gray-400">Support free education</p>
              </div>
            </div>
            <button
              onClick={() => setShowUpgrade(true)}
              className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Remove Ads
            </button>
          </div>
        )}

        {/* User Stats */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold">Welcome, {user.name}!</h2>
              <p className="text-gray-400 flex items-center gap-2 mt-1">
                {user.plan === 'premium' ? (
                  <>
                    <Crown className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-400">Premium Member</span>
                  </>
                ) : (
                  <span className="text-cyan-400">Free with Ads</span>
                )}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border border-purple-500/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Completed</p>
                  <p className="text-3xl font-bold text-white mt-1">{completedCount}/{totalCount}</p>
                </div>
                <BookOpen className="w-10 h-10 text-purple-400" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 border border-cyan-500/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Progress</p>
                  <p className="text-3xl font-bold text-white mt-1">{Math.round(progressPercentage)}%</p>
                </div>
                <TrendingUp className="w-10 h-10 text-cyan-400" />
              </div>
            </div>
<div className="bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Daily Streak</p>
                  <p className="text-3xl font-bold text-white mt-1">7 🔥</p>
                </div>
                <Star className="w-10 h-10 text-orange-400" />
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        {aiRecommendations.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-6 h-6 text-purple-400" />
              <h3 className="text-2xl font-bold">AI Picks for You</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {aiRecommendations.map(course => (
                <div
                  key={course.id}
                  onClick={() => setSelectedCourse(course)}
                  className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-xl p-6 cursor-pointer hover:scale-105 transition-all"
                >
                  <span className="text-xs font-semibold text-purple-400">{course.category}</span>
                  <h4 className="font-bold text-lg mt-2 mb-2">{course.title}</h4>
                  <p className="text-gray-400 text-sm">{course.duration} • {course.difficulty}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search Filter */}
        <SearchFilter 
          courses={learningContent} 
          onFilteredResults={setFilteredCourses} 
        />

        {/* All Courses */}
        <div>
          <h3 className="text-2xl font-bold mb-4">All Courses</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCourses.map(course => (
              <div
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                className={`bg-gray-900 border rounded-xl p-6 cursor-pointer transition-all hover:scale-105 ${
                  userProgress[course.id]?.completed
                    ? 'border-green-500/50 bg-green-500/5'
                    : 'border-gray-800 hover:border-cyan-500/50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-semibold text-cyan-400">{course.category}</span>
                  <div className="flex items-center gap-2">
                    {/* Bookmark Icon */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(course.id);
                      }}
                      className="p-1 hover:bg-gray-800 rounded transition-colors"
                    >
                      <Bookmark 
                        className={`w-5 h-5 ${
                          isBookmarked(course.id) 
                            ? 'fill-yellow-400 text-yellow-400' 
                            : 'text-gray-400'
                        }`}
                      />
                    </button>
                    {userProgress[course.id]?.completed && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                </div>
                <h4 className="font-bold text-lg mb-2">{course.title}</h4>
                <p className="text-gray-400 text-sm mb-3">{course.duration} • {course.difficulty}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-800 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full h-2 transition-all duration-500"
                      style={{ width: userProgress[course.id]?.completed ? '100%' : '0%' }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 py-4 flex justify-center z-40">
        <button
          onClick={() => navigate("/bookmarks")}
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-full font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg"
        >
          <Bookmark className="w-5 h-5" />
          My Bookmarks ({bookmarks.length})
        </button>
      </div>
    </div>
  );
};

export default MindStrideApp;