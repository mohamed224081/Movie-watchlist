import React from 'react';
import MovieCard from './MovieCard';

/**
 * MovieList Component
 * Displays a grid of movie cards with all the movies in the watchlist
 */
function MovieList({ movies, onUpdateStatus, onDeleteMovie, loading }) {
  
  // Show loading message if data is being fetched
  if (loading && movies.length === 0) {
    return (
      <div className="movie-list-container">
        <div className="loading-message">
          <div className="loading-spinner"></div>
          <p>Loading your movies...</p>
        </div>
      </div>
    );
  }

  // Show empty state if no movies are found
  if (movies.length === 0) {
    return (
      <div className="movie-list-container">
        <div className="empty-state">
          <div className="empty-icon">🎬</div>
          <h3>No movies in your watchlist yet!</h3>
          <p>
            Start building your movie collection by adding your first movie above.
            Search for any movie title and we'll fetch its details for you.
          </p>
          <div className="empty-suggestions">
            <h4>Popular suggestions to get started:</h4>
            <ul>
              <li>The Dark Knight</li>
              <li>Inception</li>
              <li>The Shawshank Redemption</li>
              <li>Pulp Fiction</li>
              <li>Interstellar</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-list-container">
      <div className="movie-list-header">
        <h2>Your Movie Collection</h2>
        <span className="movie-count">
          {movies.length} {movies.length === 1 ? 'movie' : 'movies'} found
        </span>
      </div>
      
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie._id}
            movie={movie}
            onUpdateStatus={onUpdateStatus}
            onDeleteMovie={onDeleteMovie}
          />
        ))}
      </div>
      
      {/* Loading overlay for when updating movies */}
      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
        </div>
      )}
    </div>
  );
}

export default MovieList;