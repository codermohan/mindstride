import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Crown, Bell, Moon, Sun, Globe, Mail, Lock, 
  CreditCard, LogOut, ChevronRight, Shield, Download,
  Share2, Award, TrendingUp, Calendar, Zap
} from 'lucide-react';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState({
    daily: true,
    weekly: true,
    achievements: true,
    marketing: false
  });

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      navigate('/login');
      return;
    }

    // Get user progress and stats
    const progress = JSON.parse(localStorage.getItem(`progress_${loggedInUser.email}`) || '{}');
    const completedCount = Object.keys(progress).filter(id => progress[id]?.completed).length;
    
    setUser({
      ...loggedInUser,
      email: loggedInUser.email || loggedInUser.username + '@mindstride.com',
      plan: loggedInUser.plan || 'free',
      joinDate: loggedInUser.joinDate || new Date().toISOString(),
      completedCourses: completedCount,
      streak: 7,
      totalMinutes: completedCount * 6
    });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    navigate('/login');
  };

  const handleUpgrade = () => {
    navigate('/app'); // Navigate to app where upgrade modal can be triggered
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/app')}
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-2"
          >
            ← Back to Learning
          </button>
          <h1 className="text-xl font-bold">Profile & Settings</h1>
          <div className="w-24"></div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 sticky top-24">
              {/* Profile Header */}
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold">
                  {user.username?.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-xl font-bold">{user.username}</h2>
                <p className="text-gray-400 text-sm">{user.email}</p>
                {user.plan === 'premium' ? (
                  <div className="mt-3 inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 px-4 py-2 rounded-full">
                    <Crown className="w-4 h-4 text-purple-400" />
                    <span className="text-sm font-semibold text-purple-400">Premium Member</span>
                  </div>
                ) : (
                  <button
                    onClick={handleUpgrade}
                    className="mt-3 bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-full text-sm font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
                  >
                    Upgrade to Premium
                  </button>
                )}
              </div>

              {/* Quick Stats */}
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-800">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Joined</span>
                  <span className="text-white font-semibold">
                    {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Courses Completed</span>
                  <span className="text-cyan-400 font-bold">{user.completedCourses}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Current Streak</span>
                  <span className="text-orange-400 font-bold">{user.streak} days 🔥</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Learning Time</span>
                  <span className="text-green-400 font-bold">{user.totalMinutes} min</span>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'profile' ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span>Profile</span>
                  <ChevronRight className="w-4 h-4 ml-auto" />
                </button>
                <button
                  onClick={() => setActiveTab('subscription')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'subscription' ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  <Crown className="w-5 h-5" />
                  <span>Subscription</span>
                  <ChevronRight className="w-4 h-4 ml-auto" />
                </button>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'notifications' ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  <Bell className="w-5 h-5" />
                  <span>Notifications</span>
                  <ChevronRight className="w-4 h-4 ml-auto" />
                </button>
                <button
                  onClick={() => setActiveTab('preferences')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'preferences' ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  <Globe className="w-5 h-5" />
                  <span>Preferences</span>
                  <ChevronRight className="w-4 h-4 ml-auto" />
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'security' ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  <Shield className="w-5 h-5" />
                  <span>Security</span>
                  <ChevronRight className="w-4 h-4 ml-auto" />
                </button>
              </nav>

              <button
                onClick={handleLogout}
                className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Log Out</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Username</label>
                      <input
                        type="text"
                        value={user.username}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none"
                        disabled
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Email</label>
                      <div className="flex gap-3">
                        <input
                          type="email"
                          value={user.email}
                          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none"
                        />
                        <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition-colors">
                          Update
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Bio</label>
                      <textarea
                        placeholder="Tell us about yourself..."
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none resize-none"
                        rows="4"
                      ></textarea>
                    </div>

                    <div className="pt-6 border-t border-gray-800">
                      <h3 className="text-lg font-bold mb-4">Learning Goals</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-800 rounded-lg p-4">
                          <Calendar className="w-8 h-8 text-purple-400 mb-2" />
                          <p className="text-sm text-gray-400">Daily Goal</p>
                          <p className="text-xl font-bold">10 min</p>
                        </div>
                        <div className="bg-gray-800 rounded-lg p-4">
                          <Award className="w-8 h-8 text-cyan-400 mb-2" />
                          <p className="text-sm text-gray-400">Weekly Goal</p>
                          <p className="text-xl font-bold">3 courses</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'subscription' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Subscription & Billing</h2>
                  
                  <div className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-xl p-6 mb-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-1">
                          {user.plan === 'premium' ? 'Premium Plan' : 'Free Plan'}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          {user.plan === 'premium' 
                            ? 'Unlimited ad-free learning' 
                            : 'Limited access with ads'}
                        </p>
                      </div>
                      <Crown className={`w-8 h-8 ${user.plan === 'premium' ? 'text-purple-400' : 'text-gray-600'}`} />
                    </div>
                    
                    {user.plan === 'premium' ? (
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Billing Cycle</span>
                          <span className="text-white font-semibold">Monthly - $5/month</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Next Billing Date</span>
                          <span className="text-white font-semibold">Jan 15, 2025</span>
                        </div>
                        <button className="w-full mt-4 bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition-colors">
                          Cancel Subscription
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={handleUpgrade}
                        className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-lg font-semibold transition-all"
                      >
                        Upgrade to Premium
                      </button>
                    )}
                  </div>

                  {user.plan === 'premium' && (
                    <div>
                      <h3 className="text-lg font-bold mb-4">Payment Method</h3>
                      <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-6 h-6 text-cyan-400" />
                          <div>
                            <p className="font-semibold">•••• •••• •••• 4242</p>
                            <p className="text-sm text-gray-400">Expires 12/25</p>
                          </div>
                        </div>
                        <button className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold">
                          Update
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 pt-6 border-t border-gray-800">
                    <h3 className="text-lg font-bold mb-4">Referral Program</h3>
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Share2 className="w-6 h-6 text-purple-400" />
                          <div>
                            <p className="font-semibold">Invite Friends</p>
                            <p className="text-sm text-gray-400">Get 1 month free for each referral</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value="https://mindstride.com/ref/NMVK99"
                          className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm"
                          readOnly
                        />
                        <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                          Copy
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Notification Preferences</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-4 border-b border-gray-800">
                      <div>
                        <p className="font-semibold">Daily Reminders</p>
                        <p className="text-sm text-gray-400">Get reminded to complete your daily learning goal</p>
                      </div>
                      <button
                        onClick={() => setNotifications({...notifications, daily: !notifications.daily})}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          notifications.daily ? 'bg-cyan-500' : 'bg-gray-700'
                        }`}
                      >
                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          notifications.daily ? 'transform translate-x-6' : ''
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-4 border-b border-gray-800">
                      <div>
                        <p className="font-semibold">Weekly Progress</p>
                        <p className="text-sm text-gray-400">Summary of your weekly achievements</p>
                      </div>
                      <button
                        onClick={() => setNotifications({...notifications, weekly: !notifications.weekly})}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          notifications.weekly ? 'bg-cyan-500' : 'bg-gray-700'
                        }`}
                      >
                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          notifications.weekly ? 'transform translate-x-6' : ''
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-4 border-b border-gray-800">
                      <div>
                        <p className="font-semibold">Achievement Unlocked</p>
                        <p className="text-sm text-gray-400">Celebrate when you earn new badges</p>
                      </div>
                      <button
                        onClick={() => setNotifications({...notifications, achievements: !notifications.achievements})}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          notifications.achievements ? 'bg-cyan-500' : 'bg-gray-700'
                        }`}
                      >
                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          notifications.achievements ? 'transform translate-x-6' : ''
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-4">
                      <div>
                        <p className="font-semibold">Marketing Emails</p>
                        <p className="text-sm text-gray-400">New courses, features, and special offers</p>
                      </div>
                      <button
                        onClick={() => setNotifications({...notifications, marketing: !notifications.marketing})}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          notifications.marketing ? 'bg-cyan-500' : 'bg-gray-700'
                        }`}
                      >
                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          notifications.marketing ? 'transform translate-x-6' : ''
                        }`}></div>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'preferences' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">App Preferences</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-center justify-between py-4 border-b border-gray-800">
                      <div className="flex items-center gap-3">
                        {darkMode ? <Moon className="w-6 h-6 text-purple-400" /> : <Sun className="w-6 h-6 text-yellow-400" />}
                        <div>
                          <p className="font-semibold">Dark Mode</p>
                          <p className="text-sm text-gray-400">Easier on the eyes</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          darkMode ? 'bg-cyan-500' : 'bg-gray-700'
                        }`}
                      >
                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          darkMode ? 'transform translate-x-6' : ''
                        }`}></div>
                      </button>
                    </div>

                    {user.plan === 'premium' && (
                      <div className="py-4 border-b border-gray-800">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Download className="w-6 h-6 text-cyan-400" />
                            <div>
                              <p className="font-semibold">Offline Downloads</p>
                              <p className="text-sm text-gray-400">Save courses for offline learning</p>
                            </div>
                          </div>
                        </div>
                        <button className="w-full bg-gray-800 hover:bg-gray-700 py-3 rounded-lg font-semibold transition-colors">
                          Manage Downloads
                        </button>
                      </div>
                    )}

                    <div className="py-4">
                      <label className="block mb-3">
                        <span className="font-semibold">Default Learning Pace</span>
                        <p className="text-sm text-gray-400 mb-3">How fast should courses progress?</p>
                      </label>
                      <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none">
                        <option>Relaxed (5 min/day)</option>
                        <option selected>Normal (10 min/day)</option>
                        <option>Intensive (20 min/day)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Change Password</h3>
                      <div className="space-y-3">
                        <input
                          type="password"
                          placeholder="Current Password"
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none"
                        />
                        <input
                          type="password"
                          placeholder="New Password"
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none"
                        />
                        <input
                          type="password"
                          placeholder="Confirm New Password"
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none"
                        />
                        <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition-colors">
                          Update Password
                        </button>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-800">
                      <h3 className="font-semibold mb-3">Active Sessions</h3>
                      <div className="bg-gray-800 rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">Current Device</p>
                            <p className="text-sm text-gray-400">Last active: Now</p>
                          </div>
                          <span className="text-green-400 text-sm">Active</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-800">
                      <h3 className="font-semibold text-red-400 mb-3">Danger Zone</h3>
                      <button className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 py-3 rounded-lg font-semibold transition-colors">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;