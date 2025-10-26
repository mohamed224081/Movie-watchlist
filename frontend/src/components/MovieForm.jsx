import React, { useState } from 'react';

/**
 * MovieForm Component
 * Handles the input form for adding new movies to the watchlist
 * Fetches movie data from backend which calls OMDB API
 */
function MovieForm({ onAddMovie, loading }) {
  // State for the movie title input
  const [title, setTitle] = useState('');
  
  // State for form submission status
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate input
    if (!title.trim()) {
      setMessage('Please enter a movie title');
      setMessageType('error');
      return;
    }
    
    // Clear previous messages
    setMessage('');
    setMessageType('');
    
    try {
      // Call the parent component's addMovie function
      const result = await onAddMovie(title.trim());
      
      if (result.success) {
        setMessage(result.message);
        setMessageType('success');
        setTitle(''); // Clear the input field
        
        // Clear success message after 3 seconds
        setTimeout(() => {
          setMessage('');
          setMessageType('');
        }, 3000);
      } else {
        setMessage(result.message);
        setMessageType('error');
      }
    } catch (error) {
      setMessage('An unexpected error occurred');
      setMessageType('error');
    }
  };

  /**
   * Handle input change
   */
  const handleInputChange = (e) => {
    setTitle(e.target.value);
    
    // Clear error message when user starts typing
    if (message && messageType === 'error') {
      setMessage('');
      setMessageType('');
    }
  };

  return (
    <div className="movie-form-container">
      <h2>Add New Movie</h2>
      <form className="movie-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter movie title (e.g., 'The Dark Knight')"
            value={title}
            onChange={handleInputChange}
            disabled={loading}
            className="movie-input"
          />
          <button 
            type="submit" 
            disabled={loading || !title.trim()}
            className="add-btn"
          >
            {loading ? (
              <>
                <span className="btn-spinner"></span>
                Adding...
              </>
            ) : (
              <>
                <span>➕</span>
                Add Movie
              </>
            )}
          </button>
        </div>
        
        {/* Display success/error messages */}
        {message && (
          <div className={`message ${messageType}`}>
            {messageType === 'success' ? '✅' : '❌'} {message}
          </div>
        )}
      </form>
      
      {/* Instructions */}
      <div className="form-instructions">
        <p>
          <strong>💡 Tip:</strong> Enter any movie title and we'll fetch its details from our movie database.
          The movie will be added to your "To Watch" list by default.
        </p>
      </div>
    </div>
  );
}

export default MovieForm;