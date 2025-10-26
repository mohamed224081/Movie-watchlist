import React, { useState } from 'react';

/**
 * MovieCard Component
 * Displays individual movie information with actions to update status or delete
 */
function MovieCard({ movie, onUpdateStatus, onDeleteMovie }) {
  // State for managing loading states on individual actions
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  /**
   * Handle status toggle (Watched ↔ To Watch)
   */
  const handleStatusToggle = async () => {
    setIsUpdating(true);
    
    const newStatus = movie.status === 'Watched' ? 'To Watch' : 'Watched';
    
    try {
      await onUpdateStatus(movie._id, newStatus);
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  /**
   * Handle movie deletion
   */
  const handleDelete = async () => {
    setIsDeleting(true);
    
    try {
      await onDeleteMovie(movie._id);
    } catch (error) {
      console.error('Error deleting movie:', error);
      setIsDeleting(false); // Reset state if deletion fails
    }
  };

  /**
   * Handle poster image error (fallback to placeholder)
   */
  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/300x400/cccccc/666666?text=No+Poster';
  };

  /**
   * Format the movie year for display
   */
  const formatYear = (year) => {
    if (!year || year === 'N/A') return 'Unknown Year';
    return year;
  };

  /**
   * Truncate long text with ellipsis
   */
  const truncateText = (text, maxLength = 100) => {
    if (!text || text === 'N/A') return 'No description available';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className={`movie-card ${movie.status.toLowerCase().replace(' ', '-')}`}>
      {/* Movie Poster */}
      <div className="movie-poster">
        <img
          src={movie.poster || 'https://via.placeholder.com/300x400/cccccc/666666?text=No+Poster'}
          alt={`${movie.title} poster`}
          onError={handleImageError}
        />
        
        {/* Status Badge */}
        <div className={`status-badge ${movie.status.toLowerCase().replace(' ', '-')}`}>
          {movie.status === 'Watched' ? '✅' : '📋'} {movie.status}
        </div>
      </div>

      {/* Movie Information */}
      <div className="movie-info">
        <h3 className="movie-title" title={movie.title}>
          {movie.title}
        </h3>
        
        <div className="movie-details">
          <p className="movie-year">📅 {formatYear(movie.year)}</p>
          
          {movie.genre && movie.genre !== 'N/A' && (
            <p className="movie-genre">🎭 {movie.genre}</p>
          )}
          
          {movie.plot && (
            <p className="movie-plot" title={movie.plot}>
              {truncateText(movie.plot)}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="movie-actions">
          <button
            className={`status-btn ${movie.status.toLowerCase().replace(' ', '-')}`}
            onClick={handleStatusToggle}
            disabled={isUpdating}
            title={`Mark as ${movie.status === 'Watched' ? 'To Watch' : 'Watched'}`}
          >
            {isUpdating ? (
              <span className="btn-spinner"></span>
            ) : (
              <>
                {movie.status === 'Watched' ? '📋' : '✅'}
                <span className="btn-text">
                  {movie.status === 'Watched' ? 'Mark To Watch' : 'Mark Watched'}
                </span>
              </>
            )}
          </button>
          
          <button
            className="delete-btn"
            onClick={handleDelete}
            disabled={isDeleting}
            title="Remove from watchlist"
          >
            {isDeleting ? (
              <span className="btn-spinner"></span>
            ) : (
              <>
                🗑️
                <span className="btn-text">Delete</span>
              </>
            )}
          </button>
        </div>

        {/* Movie Metadata */}
        <div className="movie-metadata">
          {movie.createdAt && (
            <small className="added-date">
              Added: {new Date(movie.createdAt).toLocaleDateString()}
            </small>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;