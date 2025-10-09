import React, { useState } from 'react';
import { Search, Filter, X, Clock, TrendingUp, BookOpen } from 'lucide-react';

const SearchFilter = ({ courses, onFilteredResults }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    categories: [],
    difficulty: [],
    duration: [],
    sortBy: 'recommended'
  });

  const categories = ['Programming', 'DevOps', 'Web Design', 'Backend', 'AI/ML', 'Cloud', 'Architecture', 'Security'];
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
  const durations = ['0-5 min', '5-10 min', '10+ min'];

  const handleSearch = (value) => {
    setSearchTerm(value);
    applyFilters(value, filters);
  };

  const handleFilterChange = (filterType, value) => {
    let newFilters = { ...filters };
    
    if (filterType === 'sortBy') {
      newFilters.sortBy = value;
    } else {
      if (newFilters[filterType].includes(value)) {
        newFilters[filterType] = newFilters[filterType].filter(item => item !== value);
      } else {
        newFilters[filterType] = [...newFilters[filterType], value];
      }
    }
    
    setFilters(newFilters);
    applyFilters(searchTerm, newFilters);
  };

  const applyFilters = (search, currentFilters) => {
    let filtered = [...courses];

    // Search filter
    if (search) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.category.toLowerCase().includes(search.toLowerCase()) ||
        course.content.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category filter
    if (currentFilters.categories.length > 0) {
      filtered = filtered.filter(course =>
        currentFilters.categories.includes(course.category)
      );
    }

    // Difficulty filter
    if (currentFilters.difficulty.length > 0) {
      filtered = filtered.filter(course =>
        currentFilters.difficulty.includes(course.difficulty)
      );
    }

    // Duration filter
    if (currentFilters.duration.length > 0) {
      filtered = filtered.filter(course => {
        const duration = parseInt(course.duration);
        return currentFilters.duration.some(range => {
          if (range === '0-5 min') return duration <= 5;
          if (range === '5-10 min') return duration > 5 && duration <= 10;
          if (range === '10+ min') return duration > 10;
          return false;
        });
      });
    }

    // Sort
    switch (currentFilters.sortBy) {
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      case 'popular':
        filtered.sort((a, b) => Math.random() - 0.5); // Mock popularity
        break;
      case 'duration-asc':
        filtered.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
        break;
      case 'duration-desc':
        filtered.sort((a, b) => parseInt(b.duration) - parseInt(a.duration));
        break;
      default:
        break;
    }

    onFilteredResults(filtered);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setFilters({
      categories: [],
      difficulty: [],
      duration: [],
      sortBy: 'recommended'
    });
    onFilteredResults(courses);
  };

  const activeFilterCount = 
    filters.categories.length + 
    filters.difficulty.length + 
    filters.duration.length;

  return (
    <div className="mb-6">
      {/* Search Bar */}
      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses, categories, or topics..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => handleSearch('')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="bg-gray-900 border border-gray-800 rounded-xl px-6 py-3 hover:border-cyan-500 transition-all flex items-center gap-2 relative"
        >
          <Filter className="w-5 h-5" />
          <span className="hidden sm:inline">Filters</span>
          {activeFilterCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-cyan-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Active Filters Tags */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {filters.categories.map(cat => (
            <span key={cat} className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm flex items-center gap-2 border border-purple-500/30">
              {cat}
              <button onClick={() => handleFilterChange('categories', cat)}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {filters.difficulty.map(diff => (
            <span key={diff} className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-sm flex items-center gap-2 border border-orange-500/30">
              {diff}
              <button onClick={() => handleFilterChange('difficulty', diff)}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {filters.duration.map(dur => (
            <span key={dur} className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm flex items-center gap-2 border border-cyan-500/30">
              {dur}
              <button onClick={() => handleFilterChange('duration', dur)}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <button
            onClick={clearAllFilters}
            className="text-gray-400 hover:text-white text-sm underline"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Category Filter */}
            <div>
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-400" />
                Category
              </h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <label key={category} className="flex items-center gap-2 cursor-pointer hover:text-cyan-400 transition-colors">
                    <input
                      type="checkbox"
                      checked={filters.categories.includes(category)}
                      onChange={() => handleFilterChange('categories', category)}
                      className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-cyan-500 focus:ring-cyan-500"
                    />
                    <span className="text-sm">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div>
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-orange-400" />
                Difficulty
              </h3>
              <div className="space-y-2">
                {difficulties.map(difficulty => (
                  <label key={difficulty} className="flex items-center gap-2 cursor-pointer hover:text-cyan-400 transition-colors">
                    <input
                      type="checkbox"
                      checked={filters.difficulty.includes(difficulty)}
                      onChange={() => handleFilterChange('difficulty', difficulty)}
                      className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-cyan-500 focus:ring-cyan-500"
                    />
                    <span className="text-sm">{difficulty}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Duration Filter */}
            <div>
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                Duration
              </h3>
              <div className="space-y-2">
                {durations.map(duration => (
                  <label key={duration} className="flex items-center gap-2 cursor-pointer hover:text-cyan-400 transition-colors">
                    <input
                      type="checkbox"
                      checked={filters.duration.includes(duration)}
                      onChange={() => handleFilterChange('duration', duration)}
                      className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-cyan-500 focus:ring-cyan-500"
                    />
                    <span className="text-sm">{duration}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sort By */}
            <div>
              <h3 className="font-bold mb-3">Sort By</h3>
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-cyan-500 focus:outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="newest">Newest First</option>
                <option value="popular">Most Popular</option>
                <option value="duration-asc">Shortest First</option>
                <option value="duration-desc">Longest First</option>
              </select>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-800 flex justify-between">
            <button
              onClick={clearAllFilters}
              className="text-gray-400 hover:text-white transition-colors"
            >
              Clear All Filters
            </button>
            <button
              onClick={() => setShowFilters(false)}
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilter;