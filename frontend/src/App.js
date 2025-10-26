import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';
import './App.css';

/**
 * Main App Component
 * Manages the overall state and layout of the Movie Watchlist application
 */
function App() {
  // State for storing all movies
  const [movies, setMovies] = useState([]);
  
  // State for loading indicators
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  
  // State for filtering movies
  const [filter, setFilter] = useState('All'); // 'All', 'To Watch', 'Watched'
  
  // State for statistics
  const [stats, setStats] = useState({
    total: 0,
    watched: 0,
    toWatch: 0
  });

  // API base URL
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  /**
   * Fetch all movies from the backend
   */
  const fetchMovies = async (statusFilter = null) => {
    try {
      setLoading(true);
      
      // Build query parameters
      const params = statusFilter && statusFilter !== 'All' ? { status: statusFilter } : {};
      
      const response = await axios.get(`${API_BASE_URL}/movies`, { params });
      
      setMovies(response.data.movies);
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching movies:', error);
      alert('Failed to fetch movies. Please make sure the backend server is running.');
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  };

  /**
   * Add a new movie to the watchlist
   */
  const addMovie = async (title) => {
    try {
      setLoading(true);
      
      const response = await axios.post(`${API_BASE_URL}/movies`, { title });
      
      // Refresh the movie list
      await fetchMovies(filter === 'All' ? null : filter);
      
      return { success: true, message: response.data.message };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to add movie';
      console.error('Error adding movie:', errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update movie status (Watched/To Watch)
   */
  const updateMovieStatus = async (movieId, newStatus) => {
    try {
      await axios.put(`${API_BASE_URL}/movies/${movieId}`, { status: newStatus });
      
      // Refresh the movie list
      await fetchMovies(filter === 'All' ? null : filter);
    } catch (error) {
      console.error('Error updating movie status:', error);
      alert('Failed to update movie status');
    }
  };

  /**
   * Delete a movie from the watchlist
   */
  const deleteMovie = async (movieId) => {
    if (!window.confirm('Are you sure you want to delete this movie from your watchlist?')) {
      return;
    }
    
    try {
      await axios.delete(`${API_BASE_URL}/movies/${movieId}`);
      
      // Refresh the movie list
      await fetchMovies(filter === 'All' ? null : filter);
    } catch (error) {
      console.error('Error deleting movie:', error);
      alert('Failed to delete movie');
    }
  };

  /**
   * Handle filter change
   */
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    fetchMovies(newFilter === 'All' ? null : newFilter);
  };

  // Fetch movies on component mount
  useEffect(() => {
    fetchMovies();
  }, []);

  // Show initial loading spinner
  if (initialLoading) {
    return (
      <div className="app">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your movie watchlist...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1>🎬 Movie Watchlist</h1>
        <p>Track your favorite movies and what you want to watch next!</p>
      </header>

      {/* Movie Form */}
      <MovieForm onAddMovie={addMovie} loading={loading} />

      {/* Filter Controls */}
      <div className="filter-controls">
        <h3>Filter Movies:</h3>
        <div className="filter-buttons">
          {['All', 'To Watch', 'Watched'].map((filterOption) => (
            <button
              key={filterOption}
              className={`filter-btn ${filter === filterOption ? 'active' : ''}`}
              onClick={() => handleFilterChange(filterOption)}
            >
              {filterOption}
            </button>
          ))}
        </div>
      </div>

      {/* Loading indicator */}
      {loading && (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading...</p>
        </div>
      )}

      {/* Movie List */}
      <MovieList
        movies={movies}
        onUpdateStatus={updateMovieStatus}
        onDeleteMovie={deleteMovie}
        loading={loading}
      />

      {/* Statistics */}
      <footer className="app-footer">
        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total Movies</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.watched}</span>
            <span className="stat-label">Watched</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.toWatch}</span>
            <span className="stat-label">To Watch</span>
          </div>
        </div>
        <p className="footer-text">
          Keep track of your movie journey! 🍿
        </p>
      </footer>
    </div>
  );
}

export default App;