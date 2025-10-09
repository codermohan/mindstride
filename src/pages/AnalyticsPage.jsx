import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, Calendar, Clock, Award, Target, 
  Brain, Zap, CheckCircle, BarChart3, PieChart,
  ArrowUp, ArrowDown
} from 'lucide-react';

const AnalyticsPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [analytics, setAnalytics] = useState({
    weeklyProgress: [3, 5, 2, 7, 4, 6, 5],
    categoryBreakdown: {
      'Programming': 8,
      'DevOps': 3,
      'Web Design': 2,
      'Backend': 2,
      'AI/ML': 1
    },
    learningTimes: {
      'Morning': 5,
      'Afternoon': 8,
      'Evening': 10,
      'Night': 2
    },
    monthlyMinutes: [120, 145, 180, 210, 195, 230, 250],
    achievements: 12,
    streak: 7,
    avgSessionTime: 8.5
  });

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      navigate('/login');
      return;
    }

    const progress = JSON.parse(localStorage.getItem(`progress_${loggedInUser.email}`) || '{}');
    const completedCount = Object.keys(progress).filter(id => progress[id]?.completed).length;
    
    setUser({
      ...loggedInUser,
      completedCourses: completedCount
    });
  }, [navigate]);

  if (!user) return null;

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const maxWeeklyValue = Math.max(...analytics.weeklyProgress);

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
          <h1 className="text-xl font-bold">Learning Analytics</h1>
          <div className="w-24"></div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="w-8 h-8 text-purple-400" />
              <div className="flex items-center gap-1 text-green-400 text-sm">
                <ArrowUp className="w-4 h-4" />
                <span>+12%</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">Total Completed</p>
            <p className="text-3xl font-bold mt-1">{user.completedCourses}</p>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 border border-cyan-500/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-8 h-8 text-cyan-400" />
              <div className="flex items-center gap-1 text-green-400 text-sm">
                <ArrowUp className="w-4 h-4" />
                <span>+3</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">Current Streak</p>
            <p className="text-3xl font-bold mt-1">{analytics.streak} days</p>
          </div>

          <div className="bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 text-orange-400" />
              <div className="flex items-center gap-1 text-green-400 text-sm">
                <ArrowUp className="w-4 h-4" />
                <span>+8 min</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">Avg. Session</p>
            <p className="text-3xl font-bold mt-1">{analytics.avgSessionTime} min</p>
          </div>

          <div className="bg-gradient-to-br from-pink-500/20 to-pink-500/5 border border-pink-500/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <Award className="w-8 h-8 text-pink-400" />
              <div className="flex items-center gap-1 text-green-400 text-sm">
                <ArrowUp className="w-4 h-4" />
                <span>+2</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">Achievements</p>
            <p className="text-3xl font-bold mt-1">{analytics.achievements}</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Weekly Activity */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-cyan-400" />
                Weekly Activity
              </h2>
              <span className="text-sm text-gray-400">Last 7 days</span>
            </div>
            
            <div className="h-64 flex items-end justify-between gap-2">
              {analytics.weeklyProgress.map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-gray-800 rounded-t-lg relative overflow-hidden" 
                       style={{ height: '200px' }}>
                    <div 
                      className="absolute bottom-0 w-full bg-gradient-to-t from-cyan-500 to-purple-500 rounded-t-lg transition-all duration-500"
                      style={{ height: `${(value / maxWeeklyValue) * 100}%` }}
                    >
                      <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-sm font-bold text-white">
                        {value}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">{weekDays[index]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <PieChart className="w-6 h-6 text-purple-400" />
                Learning by Category
              </h2>
            </div>

            <div className="space-y-4">
              {Object.entries(analytics.categoryBreakdown).map(([category, count], index) => {
                const colors = ['cyan', 'purple', 'orange', 'pink', 'green'];
                const color = colors[index % colors.length];
                const total = Object.values(analytics.categoryBreakdown).reduce((a, b) => a + b, 0);
                const percentage = ((count / total) * 100).toFixed(0);

                return (
                  <div key={category}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">{category}</span>
                      <span className="text-sm text-gray-400">{count} courses ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`bg-gradient-to-r from-${color}-500 to-${color}-400 h-full rounded-full transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Learning Time Preferences */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <div className="flex items-center gap-2 mb-6">
              <Clock className="w-6 h-6 text-orange-400" />
              <h2 className="text-xl font-bold">Best Learning Times</h2>
            </div>

            <div className="space-y-4">
              {Object.entries(analytics.learningTimes).map(([time, count]) => {
                const maxTime = Math.max(...Object.values(analytics.learningTimes));
                const percentage = ((count / maxTime) * 100).toFixed(0);

                return (
                  <div key={time} className="flex items-center gap-4">
                    <span className="text-sm font-semibold w-24">{time}</span>
                    <div className="flex-1 bg-gray-800 rounded-full h-8 overflow-hidden relative">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-pink-500 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                        style={{ width: `${percentage}%` }}
                      >
                        <span className="text-sm font-bold">{count}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-lg border border-orange-500/20">
              <p className="text-sm">
                <strong className="text-orange-400">AI Insight:</strong> You're most productive in the evening. 
                Consider scheduling your most challenging courses during this time!
              </p>
            </div>
          </div>

          {/* Monthly Progress */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <h2 className="text-xl font-bold">Monthly Progress</h2>
            </div>

            <div className="mb-6">
              <div className="flex items-end justify-between h-32 gap-1">
                {analytics.monthlyMinutes.map((minutes, index) => {
                  const maxMinutes = Math.max(...analytics.monthlyMinutes);
                  const height = (minutes / maxMinutes) * 100;
                  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];

                  return (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div 
                        className="w-full bg-gradient-to-t from-green-500 to-emerald-400 rounded-t transition-all duration-500 relative group cursor-pointer"
                        style={{ height: `${height}%` }}
                      >
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {minutes} min
                        </div>
                      </div>
                      <span className="text-xs text-gray-400 mt-2">{months[index]}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">This Month</p>
                <p className="text-2xl font-bold text-green-400">250 min</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">Goal</p>
                <p className="text-2xl font-bold text-purple-400">300 min</p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Goal Progress</span>
                <span className="text-sm font-bold text-green-400">83%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                <div className="bg-gradient-to-r from-green-500 to-emerald-400 h-full rounded-full" style={{ width: '83%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="mt-8 bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-6 h-6 text-yellow-400" />
            <h2 className="text-xl font-bold">Recent Achievements</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg p-4 text-center">
              <div className="w-16 h-16 bg-yellow-500/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                <Zap className="w-8 h-8 text-yellow-400" />
              </div>
              <p className="font-bold text-sm">Week Warrior</p>
              <p className="text-xs text-gray-400 mt-1">7-day streak</p>
            </div>

            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4 text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                <Brain className="w-8 h-8 text-purple-400" />
              </div>
              <p className="font-bold text-sm">Quick Learner</p>
              <p className="text-xs text-gray-400 mt-1">10 courses done</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg p-4 text-center">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                <Target className="w-8 h-8 text-cyan-400" />
              </div>
              <p className="font-bold text-sm">Goal Crusher</p>
              <p className="text-xs text-gray-400 mt-1">Monthly target hit</p>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4 text-center opacity-50">
              <div className="w-16 h-16 bg-green-500/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                <Award className="w-8 h-8 text-green-400" />
              </div>
              <p className="font-bold text-sm">Master</p>
              <p className="text-xs text-gray-400 mt-1">Complete 25 courses</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;