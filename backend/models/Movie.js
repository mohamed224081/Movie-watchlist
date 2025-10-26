const mongoose = require('mongoose');

/**
 * Movie Schema Definition
 * Defines the structure of movie documents in MongoDB
 */
const movieSchema = new mongoose.Schema({
  // Movie title from OMDB API
  title: {
    type: String,
    required: [true, 'Movie title is required'],
    trim: true
  },
  
  // Release year of the movie
  year: {
    type: String,
    required: [true, 'Movie year is required']
  },
  
  // URL to movie poster image
  poster: {
    type: String,
    default: 'https://via.placeholder.com/300x400?text=No+Poster'
  },
  
  // Watch status: "To Watch" or "Watched"
  status: {
    type: String,
    enum: ['To Watch', 'Watched'],
    default: 'To Watch'
  },
  
  // IMDB ID from OMDB API for uniqueness
  imdbID: {
    type: String,
    unique: true,
    required: true
  },
  
  // Plot summary (optional)
  plot: {
    type: String,
    default: 'No plot available'
  },
  
  // Movie genre
  genre: {
    type: String,
    default: 'Unknown'
  }
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true
});

// Create and export the Movie model
const Movie = mongoose.model('Movie', movieSchema);

module.exports = Movie;