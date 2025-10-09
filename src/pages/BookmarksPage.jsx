import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Heart, Trash2, BookOpen, Clock, TrendingUp, Folder, Plus, X } from 'lucide-react';

const BookmarksPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [collections, setCollections] = useState([]);
  const [selectedCollection, setSelectedCollection] = useState('all');
  const [showCreateCollection, setShowCreateCollection] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');

  // All courses data
  const allCourses = [
    { id: 1, title: 'JavaScript Essentials', category: 'Programming', duration: '5 min', difficulty: 'Beginner' },
    { id: 2, title: 'CSS Mastery', category: 'Web Design', duration: '4 min', difficulty: 'Beginner' },
    { id: 3, title: 'Git & GitHub Flow', category: 'DevOps', duration: '4 min', difficulty: 'Beginner' },
    { id: 4, title: 'HTML5 Deep Dive', category: 'Web Design', duration: '3 min', difficulty: 'Beginner' },
    { id: 5, title: 'React Hooks Mastery', category: 'Programming', duration: '7 min', difficulty: 'Advanced' },
    { id: 6, title: 'Node.js APIs', category: 'Backend', duration: '8 min', difficulty: 'Intermediate' },
    { id: 7, title: 'Docker Fundamentals', category: 'DevOps', duration: '6 min', difficulty: 'Intermediate' },
    { id: 8, title: 'System Design', category: 'Architecture', duration: '10 min', difficulty: 'Advanced' },
    { id: 9, title: 'Machine Learning Intro', category: 'AI/ML', duration: '9 min', difficulty: 'Intermediate' },
    { id: 10, title: 'Cloud Architecture', category: 'Cloud', duration: '8 min', difficulty: 'Advanced' },
    { id: 11, title: 'GraphQL Modern APIs', category: 'Backend', duration: '7 min', difficulty: 'Intermediate' },
    { id: 12, title: 'Kubernetes Basics', category: 'DevOps', duration: '9 min', difficulty: 'Advanced' },
    { id: 13, title: 'TypeScript Pro', category: 'Programming', duration: '6 min', difficulty: 'Intermediate' },
    { id: 14, title: 'Python for Data', category: 'Programming', duration: '7 min', difficulty: 'Beginner' },
    { id: 15, title: 'Cybersecurity 101', category: 'Security', duration: '8 min', difficulty: 'Intermediate' },
  ];

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      navigate('/login');
      return;
    }
    setUser(loggedInUser);

    // Load bookmarks
    const savedBookmarks = JSON.parse(localStorage.getItem(`bookmarks_${loggedInUser.username}`) || '[]');
    setBookmarks(savedBookmarks);

    // Load collections
    const savedCollections = JSON.parse(localStorage.getItem(`collections_${loggedInUser.username}`) || '[]');
    setCollections(savedCollections);
  }, [navigate]);

  const removeBookmark = (courseId) => {
    const updatedBookmarks = bookmarks.filter(b => b.courseId !== courseId);
    setBookmarks(updatedBookmarks);
    localStorage.setItem(`bookmarks_${user.username}`, JSON.stringify(updatedBookmarks));
  };

  const createCollection = () => {
    if (!newCollectionName.trim()) return;
    
    const newCollection = {
      id: Date.now(),
      name: newCollectionName,
      courseIds: [],
      createdAt: new Date().toISOString()
    };
    
    const updatedCollections = [...collections, newCollection];
    setCollections(updatedCollections);
    localStorage.setItem(`collections_${user.username}`, JSON.stringify(updatedCollections));
    setNewCollectionName('');
    setShowCreateCollection(false);
  };

  const addToCollection = (courseId, collectionId) => {
    const updatedCollections = collections.map(col => {
      if (col.id === collectionId) {
        return {
          ...col,
          courseIds: [...col.courseIds, courseId]
        };
      }
      return col;
    });
    
    setCollections(updatedCollections);
    localStorage.setItem(`collections_${user.username}`, JSON.stringify(updatedCollections));
  };

  const deleteCollection = (collectionId) => {
    const updatedCollections = collections.filter(col => col.id !== collectionId);
    setCollections(updatedCollections);
    localStorage.setItem(`collections_${user.username}`, JSON.stringify(updatedCollections));
    if (selectedCollection === collectionId) {
      setSelectedCollection('all');
    }
  };

  const getBookmarkedCourses = () => {
    return bookmarks.map(bookmark => {
      const course = allCourses.find(c => c.id === bookmark.courseId);
      return { ...course, bookmarkedAt: bookmark.bookmarkedAt };
    }).filter(course => course.id); // Filter out any null courses
  };

  const getCollectionCourses = (collectionId) => {
    const collection = collections.find(col => col.id === collectionId);
    if (!collection) return [];
    
    return collection.courseIds.map(courseId => {
      return allCourses.find(c => c.id === courseId);
    }).filter(course => course);
  };

  const displayedCourses = selectedCollection === 'all' 
    ? getBookmarkedCourses() 
    : getCollectionCourses(selectedCollection);

  if (!user) return null;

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
            <Bookmark className="w-6 h-6 text-yellow-400" />
            My Bookmarks
          </h1>
          <div className="w-24"></div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Collections */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg">Collections</h2>
                <button
                  onClick={() => setShowCreateCollection(true)}
                  className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <Plus className="w-5 h-5 text-cyan-400" />
                </button>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCollection('all')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center justify-between ${
                    selectedCollection === 'all'
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'hover:bg-gray-800'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    All Bookmarks
                  </span>
                  <span className="text-sm text-gray-400">{bookmarks.length}</span>
                </button>

                {collections.map(collection => (
                  <div
                    key={collection.id}
                    className={`px-4 py-3 rounded-lg transition-colors ${
                      selectedCollection === collection.id
                        ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                        : 'hover:bg-gray-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setSelectedCollection(collection.id)}
                        className="flex-1 text-left flex items-center gap-2"
                      >
                        <Folder className="w-4 h-4" />
                        {collection.name}
                      </button>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-400">{collection.courseIds.length}</span>
                        <button
                          onClick={() => deleteCollection(collection.id)}
                          className="p-1 hover:bg-red-500/20 rounded transition-colors"
                        >
                          <Trash2 className="w-3 h-3 text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {collections.length === 0 && (
                <div className="mt-4 p-4 bg-gray-800 rounded-lg text-center">
                  <p className="text-sm text-gray-400">
                    Create collections to organize your bookmarks!
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Main Content - Bookmarked Courses */}
          <div className="lg:col-span-3">
            {displayedCourses.length === 0 ? (
              <div className="bg-gray-900 rounded-2xl p-12 border border-gray-800 text-center">
                <Bookmark className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No bookmarks yet</h3>
                <p className="text-gray-400 mb-6">
                  Start bookmarking courses to access them quickly later!
                </p>
                <button
                  onClick={() => navigate('/app')}
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-3 rounded-xl font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all"
                >
                  Browse Courses
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">
                    {selectedCollection === 'all' 
                      ? `All Bookmarks (${displayedCourses.length})`
                      : collections.find(c => c.id === selectedCollection)?.name
                    }
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {displayedCourses.map(course => (
                    <div
                      key={course.id}
                      className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-cyan-500/50 transition-all group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full">
                          {course.category}
                        </span>
                        <button
                          onClick={() => removeBookmark(course.id)}
                          className="p-2 hover:bg-red-500/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>

                      <h3 className="font-bold text-lg mb-2">{course.title}</h3>

                      <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          {course.difficulty}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate('/app')}
                          className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-500 py-2 rounded-lg font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all"
                        >
                          Start Learning
                        </button>
                        
                        {collections.length > 0 && selectedCollection === 'all' && (
                          <div className="relative group/menu">
                            <button className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
                              <Folder className="w-5 h-5" />
                            </button>
                            <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-xl opacity-0 group-hover/menu:opacity-100 pointer-events-none group-hover/menu:pointer-events-auto transition-opacity z-10">
                              {collections.map(col => (
                                <button
                                  key={col.id}
                                  onClick={() => addToCollection(course.id, col.id)}
                                  className="w-full text-left px-4 py-2 hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg transition-colors"
                                >
                                  {col.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {course.bookmarkedAt && (
                        <p className="text-xs text-gray-500 mt-3">
                          Saved {new Date(course.bookmarkedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Create Collection Modal */}
      {showCreateCollection && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl p-8 max-w-md w-full border border-gray-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Create Collection</h2>
              <button
                onClick={() => setShowCreateCollection(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <input
              type="text"
              placeholder="Collection name (e.g., Frontend Mastery)"
              value={newCollectionName}
              onChange={(e) => setNewCollectionName(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white mb-6 focus:border-cyan-500 focus:outline-none"
              autoFocus
            />

            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateCollection(false)}
                className="flex-1 bg-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={createCollection}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-500 py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookmarksPage;