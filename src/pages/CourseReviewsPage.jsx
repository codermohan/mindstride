import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Star, ThumbsUp, MessageSquare, TrendingUp, User, Send } from 'lucide-react';

const CourseReviewsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const courseId = location.state?.courseId || 1;
  const courseName = location.state?.courseName || 'JavaScript Essentials';
  
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(0);
  const [newReview, setNewReview] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      navigate('/login');
      return;
    }
    setUser(loggedInUser);

    // Load reviews for this course
    const allReviews = JSON.parse(localStorage.getItem(`reviews_course_${courseId}`) || '[]');
    setReviews(allReviews);
  }, [navigate, courseId]);

  const handleSubmitReview = () => {
    if (!newRating || !newReview.trim()) {
      alert('Please provide both rating and review!');
      return;
    }

    const review = {
      id: Date.now(),
      courseId,
      username: user.username,
      rating: newRating,
      review: newReview,
      date: new Date().toISOString(),
      likes: 0,
      helpful: []
    };

    const updatedReviews = [review, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`reviews_course_${courseId}`, JSON.stringify(updatedReviews));

    // Reset form
    setNewRating(0);
    setNewReview('');
  };

  const handleLike = (reviewId) => {
    const updatedReviews = reviews.map(review => {
      if (review.id === reviewId) {
        const hasLiked = review.helpful?.includes(user.username);
        return {
          ...review,
          helpful: hasLiked
            ? review.helpful.filter(u => u !== user.username)
            : [...(review.helpful || []), user.username],
          likes: hasLiked ? review.likes - 1 : review.likes + 1
        };
      }
      return review;
    });

    setReviews(updatedReviews);
    localStorage.setItem(`reviews_course_${courseId}`, JSON.stringify(updatedReviews));
  };

  const getSortedReviews = () => {
    const sorted = [...reviews];
    switch (sortBy) {
      case 'recent':
        return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
      case 'highest':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'helpful':
        return sorted.sort((a, b) => b.likes - a.likes);
      default:
        return sorted;
    }
  };

  const getAverageRating = () => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  const getRatingDistribution = () => {
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      dist[review.rating] = (dist[review.rating] || 0) + 1;
    });
    return dist;
  };

  if (!user) return null;

  const avgRating = getAverageRating();
  const distribution = getRatingDistribution();
  const sortedReviews = getSortedReviews();

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/app')}
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-2"
          >
            ← Back to Courses
          </button>
          <h1 className="text-xl font-bold">{courseName} - Reviews</h1>
          <div className="w-24"></div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Stats */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Overall Rating</h2>

              <div className="text-center mb-6">
                <div className="text-6xl font-bold mb-2">{avgRating}</div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-6 h-6 ${
                        star <= Math.round(avgRating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-400 text-sm">{reviews.length} reviews</p>
              </div>

              {/* Rating Distribution */}
              <div className="space-y-2 mb-6">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = distribution[rating];
                  const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;

                  return (
                    <div key={rating} className="flex items-center gap-2">
                      <span className="text-sm w-12">{rating} stars</span>
                      <div className="flex-1 bg-gray-800 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-yellow-400 h-full rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-400 w-8">{count}</span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-gray-800">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                  <span className="font-semibold">Share your experience</span>
                </div>
                <p className="text-sm text-gray-400">
                  Help others by reviewing this course
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Reviews */}
          <div className="lg:col-span-2">
            {/* Write Review */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-6">
              <h3 className="text-xl font-bold mb-4">Write a Review</h3>

              {/* Star Rating */}
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Your Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setNewRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (hoverRating || newRating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                  {newRating > 0 && (
                    <span className="ml-2 text-sm text-gray-400">
                      {newRating} {newRating === 1 ? 'star' : 'stars'}
                    </span>
                  )}
                </div>
              </div>

              {/* Review Text */}
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Your Review</label>
                <textarea
                  value={newReview}
                  onChange={(e) => setNewReview(e.target.value)}
                  placeholder="Share your experience with this course..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none resize-none"
                  rows="4"
                ></textarea>
              </div>

              <button
                onClick={handleSubmitReview}
                className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                Submit Review
              </button>
            </div>

            {/* Sort Options */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">All Reviews ({reviews.length})</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-cyan-500 focus:outline-none"
              >
                <option value="recent">Most Recent</option>
                <option value="highest">Highest Rating</option>
                <option value="helpful">Most Helpful</option>
              </select>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
              {sortedReviews.length === 0 ? (
                <div className="bg-gray-900 rounded-2xl p-12 border border-gray-800 text-center">
                  <MessageSquare className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">No reviews yet</h3>
                  <p className="text-gray-400">Be the first to review this course!</p>
                </div>
              ) : (
                sortedReviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center font-bold">
                          {review.username?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold">{review.username}</p>
                          <p className="text-sm text-gray-400">
                            {new Date(review.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">{review.review}</p>

                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleLike(review.id)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                          review.helpful?.includes(user.username)
                            ? 'bg-cyan-500/20 text-cyan-400'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span className="text-sm font-semibold">
                          Helpful ({review.likes})
                        </span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseReviewsPage;