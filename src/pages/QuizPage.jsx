import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Brain, CheckCircle, XCircle, Trophy, Star, 
  Clock, ArrowRight, RotateCcw, Award, Target 
} from 'lucide-react';

const QuizPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const courseId = location.state?.courseId || 1;
  const courseName = location.state?.courseName || 'JavaScript Essentials';
  
  const [user, setUser] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [quizStarted, setQuizStarted] = useState(false);

  // Quiz questions database
  const quizDatabase = {
    1: [ // JavaScript Essentials
      {
        question: 'What is the correct way to declare a variable in ES6?',
        options: ['var x = 5', 'let x = 5', 'int x = 5', 'variable x = 5'],
        correct: 1,
        explanation: 'let and const are the modern ways to declare variables in ES6, providing block scope.'
      },
      {
        question: 'What does === operator do?',
        options: ['Assigns a value', 'Compares value and type', 'Compares only value', 'Creates a function'],
        correct: 1,
        explanation: '=== is the strict equality operator that compares both value and type without type coercion.'
      },
      {
        question: 'Which method adds an element to the end of an array?',
        options: ['push()', 'pop()', 'shift()', 'unshift()'],
        correct: 0,
        explanation: 'push() adds one or more elements to the end of an array and returns the new length.'
      },
      {
        question: 'What is a closure in JavaScript?',
        options: [
          'A loop structure',
          'A function with access to its outer scope',
          'A way to close files',
          'A class constructor'
        ],
        correct: 1,
        explanation: 'A closure gives a function access to variables from its outer scope even after the outer function has returned.'
      },
      {
        question: 'What does JSON stand for?',
        options: [
          'JavaScript Object Notation',
          'Java Standard Output Network',
          'JavaScript Online Navigation',
          'Java Syntax Object Node'
        ],
        correct: 0,
        explanation: 'JSON stands for JavaScript Object Notation, a lightweight data-interchange format.'
      }
    ],
    2: [ // CSS Mastery
      {
        question: 'What does CSS stand for?',
        options: [
          'Creative Style Sheets',
          'Cascading Style Sheets',
          'Computer Style Sheets',
          'Colorful Style Sheets'
        ],
        correct: 1,
        explanation: 'CSS stands for Cascading Style Sheets, used for styling HTML documents.'
      },
      {
        question: 'Which property is used to change text color?',
        options: ['text-color', 'font-color', 'color', 'text-style'],
        correct: 2,
        explanation: 'The color property sets the text color in CSS.'
      },
      {
        question: 'How do you make a flexbox container?',
        options: [
          'display: flex',
          'flex: container',
          'layout: flex',
          'flexbox: true'
        ],
        correct: 0,
        explanation: 'display: flex creates a flex container for flexbox layout.'
      },
      {
        question: 'What is the CSS box model?',
        options: [
          'A 3D model',
          'Content, padding, border, margin',
          'A layout template',
          'A color scheme'
        ],
        correct: 1,
        explanation: 'The box model consists of content, padding, border, and margin.'
      },
      {
        question: 'Which unit is relative to viewport width?',
        options: ['px', 'em', 'vw', 'pt'],
        correct: 2,
        explanation: 'vw (viewport width) is relative to 1% of viewport width.'
      }
    ],
    5: [ // React Hooks Mastery
      {
        question: 'What hook is used for side effects?',
        options: ['useState', 'useEffect', 'useContext', 'useReducer'],
        correct: 1,
        explanation: 'useEffect is used to perform side effects in function components.'
      },
      {
        question: 'When does useEffect run by default?',
        options: [
          'Only on mount',
          'After every render',
          'On unmount only',
          'Never automatically'
        ],
        correct: 1,
        explanation: 'useEffect runs after every render by default unless you specify dependencies.'
      },
      {
        question: 'What does useState return?',
        options: [
          'A value',
          'An array with state and setter',
          'A function',
          'An object'
        ],
        correct: 1,
        explanation: 'useState returns an array with the current state and a function to update it.'
      },
      {
        question: 'How do you create a custom hook?',
        options: [
          'Use "create" prefix',
          'Use "use" prefix',
          'Use "hook" prefix',
          'No prefix needed'
        ],
        correct: 1,
        explanation: 'Custom hooks must start with "use" by convention (e.g., useCustomHook).'
      },
      {
        question: 'What is useContext used for?',
        options: [
          'Managing state',
          'Side effects',
          'Consuming context values',
          'Creating refs'
        ],
        correct: 2,
        explanation: 'useContext is used to consume values from React Context API.'
      }
    ]
  };

  const questions = quizDatabase[courseId] || quizDatabase[1];

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      navigate('/login');
      return;
    }
    setUser(loggedInUser);
  }, [navigate]);

  useEffect(() => {
    if (quizStarted && timeLeft > 0 && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      handleFinishQuiz();
    }
  }, [timeLeft, quizStarted, showResult]);

  const startQuiz = () => {
    setQuizStarted(true);
    setTimeLeft(300);
  };

  const handleAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    const isCorrect = selectedAnswer === questions[currentQuestion].correct;
    const newAnswers = [...answers, { 
      questionIndex: currentQuestion, 
      selected: selectedAnswer, 
      correct: isCorrect,
      correctAnswer: questions[currentQuestion].correct
    }];
    setAnswers(newAnswers);
    
    if (isCorrect) {
      setScore(score + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      handleFinishQuiz(newAnswers, isCorrect ? score + 1 : score);
    }
  };

  const handleFinishQuiz = (finalAnswers = answers, finalScore = score) => {
    setShowResult(true);
    
    // Save quiz result
    const percentage = Math.round((finalScore / questions.length) * 100);
    const quizResult = {
      courseId,
      courseName,
      score: finalScore,
      total: questions.length,
      percentage,
      date: new Date().toISOString(),
      answers: finalAnswers
    };
    
    const quizHistory = JSON.parse(localStorage.getItem(`quiz_history_${user.username}`) || '[]');
    quizHistory.push(quizResult);
    localStorage.setItem(`quiz_history_${user.username}`, JSON.stringify(quizHistory));
  };

  const retakeQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
    setTimeLeft(300);
    setQuizStarted(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!user) return null;

  const percentage = Math.round((score / questions.length) * 100);

  // Start Screen
  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-gray-900 rounded-2xl p-8 border border-gray-800">
          <div className="text-center mb-8">
            <Brain className="w-20 h-20 text-purple-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">{courseName} Quiz</h1>
            <p className="text-gray-400">Test your knowledge and earn points!</p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
              <span className="text-gray-400">Questions</span>
              <span className="font-bold">{questions.length} Questions</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
              <span className="text-gray-400">Time Limit</span>
              <span className="font-bold">5 Minutes</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
              <span className="text-gray-400">Passing Score</span>
              <span className="font-bold">70%</span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={startQuiz}
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white py-4 rounded-xl font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all transform hover:scale-105"
            >
              Start Quiz
            </button>
            <button
              onClick={() => navigate('/app')}
              className="w-full bg-gray-800 text-white py-4 rounded-xl font-semibold hover:bg-gray-700 transition-all"
            >
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (showResult) {
    const passed = percentage >= 70;

    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-gray-900 rounded-2xl p-8 border border-gray-800">
          <div className="text-center mb-8">
            {passed ? (
              <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
            ) : (
              <Target className="w-20 h-20 text-orange-400 mx-auto mb-4" />
            )}
            <h1 className="text-3xl font-bold mb-2">
              {passed ? 'Congratulations!' : 'Keep Learning!'}
            </h1>
            <p className="text-gray-400">
              {passed 
                ? 'You passed the quiz!' 
                : 'You need 70% to pass. Try again!'}
            </p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="relative w-32 h-32">
                <svg className="transform -rotate-90 w-32 h-32">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-gray-700"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - percentage / 100)}`}
                    className={passed ? 'text-green-400' : 'text-orange-400'}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold">{percentage}%</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-gray-400 text-sm">Correct</p>
                <p className="text-2xl font-bold text-green-400">{score}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Incorrect</p>
                <p className="text-2xl font-bold text-red-400">{questions.length - score}</p>
              </div>
            </div>
          </div>

          {/* Review Answers */}
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-4">Review Answers</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {answers.map((answer, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    answer.correct
                      ? 'bg-green-500/10 border-green-500/30'
                      : 'bg-red-500/10 border-red-500/30'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-sm font-semibold">Question {index + 1}</span>
                    {answer.correct ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                  <p className="text-sm text-gray-300 mb-2">{questions[index].question}</p>
                  {!answer.correct && (
                    <p className="text-xs text-gray-400">
                      <strong className="text-green-400">Correct:</strong>{' '}
                      {questions[index].options[answer.correctAnswer]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={retakeQuiz}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Retake Quiz
            </button>
            <button
              onClick={() => navigate('/app')}
              className="w-full bg-gray-800 text-white py-4 rounded-xl font-semibold hover:bg-gray-700 transition-all"
            >
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen
  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to quit? Your progress will be lost.')) {
                  navigate('/app');
                }
              }}
              className="text-gray-400 hover:text-white"
            >
              ← Quit
            </button>
            <span className="text-gray-400">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <div className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-full">
            <Clock className="w-4 h-4 text-orange-400" />
            <span className="font-bold">{formatTime(timeLeft)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-cyan-500 to-purple-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 mb-6">
          <h2 className="text-2xl font-bold mb-6">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedAnswer === index
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-gray-700 hover:border-gray-600 bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index
                        ? 'border-cyan-500 bg-cyan-500'
                        : 'border-gray-600'
                    }`}
                  >
                    {selectedAnswer === index && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={selectedAnswer === null}
          className={`w-full py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
            selectedAnswer === null
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:from-cyan-600 hover:to-purple-600 transform hover:scale-105'
          }`}
        >
          {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default QuizPage;