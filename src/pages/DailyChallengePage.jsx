import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Trophy, Target, Flame, Star, Gift, CheckCircle, 
  Lock, Zap, Clock, Award, TrendingUp, Users
} from 'lucide-react';

const DailyChallengePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  
  const dailyChallenges = [
    {
      id: 1,
      title: 'Morning Learner',
      description: 'Complete 1 course before 12 PM',
      reward: '50 XP + Streak Bonus',
      icon: '🌅',
      difficulty: 'Easy',
      timeLeft: '8h 30m',
      progress: 0,
      total: 1,
      completed: false,
      locked: false
    },
    {
      id: 2,
      title: 'Speed Reader',
      description: 'Finish 3 courses in one day',
      reward: '100 XP + Badge',
      icon: '⚡',
      difficulty: 'Medium',
      timeLeft: '14h 30m',
      progress: 1,
      total: 3,
      completed: false,
      locked: false
    },
    {
      id: 3,
      title: 'Category Explorer',
      description: 'Learn from 3 different categories',
      reward: '150 XP + Premium Day',
      icon: '🎯',
      difficulty: 'Hard',
      timeLeft: '23h 30m',
      progress: 0,
      total: 3,
      completed: false,
      locked: false
    },
    {
      id: 4,
      title: 'Weekend Warrior',
      description: 'Complete 5 courses this weekend',
      reward: '200 XP + Exclusive Badge',
      icon: '💪',
      difficulty: 'Expert',
      timeLeft: 'Unlocks Saturday',
      progress: 0,
      total: 5,
      completed: false,
      locked: true
    }
  ];

  const weeklyChallenges = [
    {
      id: 5,
      title: 'Consistency King',
      description: 'Maintain 7-day learning streak',
      reward: '500 XP + Crown Badge',
      icon: '👑',
      timeLeft: '4 days',
      progress: 7,
      total: 7,
      completed: false
    },
    {
      id: 6,
      title: 'Knowledge Hunter',
      description: 'Complete 15 courses this week',
      reward: '1000 XP + Premium Week',
      icon: '🎓',
      timeLeft: '4 days',
      progress: 8,
      total: 15,
      completed: false
    }
  ];

  const leaderboard = [
    { rank: 1, name: 'AlexCoder', xp: 2450, avatar: '🥇' },
    { rank: 2, name: 'TechNinja', xp: 2380, avatar: '🥈' },
    { rank: 3, name: 'DevMaster', xp: 2210, avatar: '🥉' },
    { rank: 4, name: 'You (Nmvk)', xp: 1850, avatar: '👤', isUser: true },
    { rank: 5, name: 'CodeWizard', xp: 1720, avatar: '🧙' }
  ];

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      navigate('/login');
      return;
    }
    setUser(loggedInUser);
  }, [navigate]);

  if (!user) return null;

  const DifficultyBadge = ({ difficulty }) => {
    const colors = {
      'Easy': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Medium': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      'Hard': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      'Expert': 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return (
      <span className={`text-xs px-2 py-1 rounded-full border ${colors[difficulty]}`}>
        {difficulty}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/app')}
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-2"
          >
            ← Back to Learning
          </button>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            Daily Challenges
          </h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/30">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="font-bold">1,850 XP</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* User Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl p-6">
            <Flame className="w-10 h-10 text-orange-400 mb-3" />
            <p className="text-gray-400 text-sm">Current Streak</p>
            <p className="text-3xl font-bold mt-1">7 days 🔥</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-6">
            <Trophy className="w-10 h-10 text-purple-400 mb-3" />
            <p className="text-gray-400 text-sm">Level</p>
            <p className="text-3xl font-bold mt-1">12</p>
            <div className="mt-2 bg-gray-800 rounded-full h-2">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-xl p-6">
            <Star className="w-10 h-10 text-cyan-400 mb-3" />
            <p className="text-gray-400 text-sm">Weekly Rank</p>
            <p className="text-3xl font-bold mt-1">#4</p>
          </div>

          <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-6">
            <Gift className="w-10 h-10 text-green-400 mb-3" />
            <p className="text-gray-400 text-sm">Rewards Earned</p>
            <p className="text-3xl font-bold mt-1">23</p>
          </div>
        </div>

        {/* Daily Challenges */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Target className="w-6 h-6 text-cyan-400" />
              Today's Challenges
            </h2>
            <div className="flex items-center gap-2 text-gray-400">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Resets in 15h 30m</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dailyChallenges.map(challenge => (
              <div
                key={challenge.id}
                className={`bg-gray-900 border rounded-xl p-6 transition-all hover:scale-105 cursor-pointer ${
                  challenge.locked 
                    ? 'border-gray-800 opacity-60' 
                    : challenge.completed 
                    ? 'border-green-500/50 bg-green-500/5'
                    : 'border-gray-800 hover:border-cyan-500/50'
                }`}
                onClick={() => !challenge.locked && setSelectedChallenge(challenge)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{challenge.icon}</div>
                    <div>
                      <h3 className="font-bold text-lg flex items-center gap-2">
                        {challenge.title}
                        {challenge.locked && <Lock className="w-4 h-4 text-gray-500" />}
                      </h3>
                      <DifficultyBadge difficulty={challenge.difficulty} />
                    </div>
                  </div>
                  {challenge.completed && <CheckCircle className="w-6 h-6 text-green-400" />}
                </div>

                <p className="text-gray-400 text-sm mb-4">{challenge.description}</p>

                {!challenge.locked && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-400">Progress</span>
                      <span className="font-bold text-cyan-400">{challenge.progress}/{challenge.total}</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-cyan-500 to-purple-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-semibold">{challenge.reward}</span>
                  </div>
                  <span className="text-xs text-gray-400">{challenge.timeLeft}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Challenges */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-purple-400" />
            Weekly Challenges
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weeklyChallenges.map(challenge => (
              <div
                key={challenge.id}
                className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6 hover:scale-105 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{challenge.icon}</div>
                    <div>
                      <h3 className="font-bold text-lg">{challenge.title}</h3>
                      <p className="text-sm text-gray-400">{challenge.timeLeft} remaining</p>
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 text-sm mb-4">{challenge.description}</p>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-400">Progress</span>
                    <span className="font-bold text-purple-400">{challenge.progress}/{challenge.total}</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-yellow-400">
                  <Award className="w-4 h-4" />
                  <span className="text-sm font-semibold">{challenge.reward}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Users className="w-6 h-6 text-cyan-400" />
              Weekly Leaderboard
            </h2>
            <button className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              View All
            </button>
          </div>

          <div className="space-y-3">
            {leaderboard.map((player) => (
              <div
                key={player.rank}
                className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                  player.isUser
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30'
                    : 'bg-gray-800 hover:bg-gray-750'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    player.rank === 1 ? 'bg-yellow-500/20 text-yellow-400' :
                    player.rank === 2 ? 'bg-gray-400/20 text-gray-300' :
                    player.rank === 3 ? 'bg-orange-500/20 text-orange-400' :
                    'bg-gray-700 text-gray-400'
                  }`}>
                    {player.rank <= 3 ? player.avatar : player.rank}
                  </div>
                  <div>
                    <p className={`font-bold ${player.isUser ? 'text-cyan-400' : 'text-white'}`}>
                      {player.name}
                    </p>
                    <p className="text-sm text-gray-400">{player.xp} XP</p>
                  </div>
                </div>
                {player.rank === 1 && (
                  <Trophy className="w-6 h-6 text-yellow-400" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-lg border border-purple-500/20">
            <p className="text-sm text-center">
              <strong className="text-cyan-400">Need 560 more XP</strong> to reach 3rd place! 
              Complete today's challenges to climb the ranks! 🚀
            </p>
          </div>
        </div>
      </div>

      {/* Challenge Detail Modal */}
      {selectedChallenge && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl p-8 max-w-lg w-full border border-gray-800">
            <button
              onClick={() => setSelectedChallenge(null)}
              className="float-right text-gray-400 hover:text-white"
            >
              ×
            </button>
            
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{selectedChallenge.icon}</div>
              <h2 className="text-2xl font-bold mb-2">{selectedChallenge.title}</h2>
              <DifficultyBadge difficulty={selectedChallenge.difficulty} />
            </div>

            <p className="text-gray-300 text-center mb-6">{selectedChallenge.description}</p>

            <div className="bg-gray-800 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400">Progress</span>
                <span className="font-bold text-cyan-400">
                  {selectedChallenge.progress}/{selectedChallenge.total}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(selectedChallenge.progress / selectedChallenge.total) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Reward</span>
                <span className="font-bold text-yellow-400 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  {selectedChallenge.reward}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Time Remaining</span>
                <span className="font-bold text-orange-400">{selectedChallenge.timeLeft}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedChallenge(null);
                navigate('/app');
              }}
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white py-3 rounded-xl font-semibold transition-all"
            >
              Start Challenge
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyChallengePage;