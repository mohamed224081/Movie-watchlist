const express = require('express');
const axios = require('axios');
const Movie = require('../models/Movie');

const router = express.Router();

/**
 * Helper function to fetch movie data from OMDB API
 * @param {string} title - Movie title to search for
 * @returns {Promise<Object>} Movie data from OMDB API
 */
const fetchMovieFromOMDB = async (title) => {
  const apiKey = process.env.OMDB_API_KEY;
  
  if (!apiKey) {
    throw new Error('OMDB API key is not configured. Please set OMDB_API_KEY in your .env file');
  }
  
  try {
    const response = await axios.get(`http://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${apiKey}`);
    
    if (response.data.Response === 'False') {
      throw new Error(response.data.Error || 'Movie not found');
    }
    
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch movie data: ${error.message}`);
  }
};

/**
 * POST /api/movies
 * Add a new movie to the watchlist by fetching details from OMDB API
 */
router.post('/', async (req, res) => {
  try {
    const { title } = req.body;
    
    // Validate request body
    if (!title || title.trim() === '') {
      return res.status(400).json({ 
        error: 'Movie title is required',
        message: 'Please provide a movie title to search for' 
      });
    }
    
    // Fetch movie data from OMDB API
    const omdbData = await fetchMovieFromOMDB(title.trim());
    
    // Check if movie already exists in database
    const existingMovie = await Movie.findOne({ imdbID: omdbData.imdbID });
    if (existingMovie) {
      return res.status(409).json({ 
        error: 'Movie already exists',
        message: 'This movie is already in your watchlist',
        movie: existingMovie 
      });
    }
    
    // Create new movie document
    const newMovie = new Movie({
      title: omdbData.Title,
      year: omdbData.Year,
      poster: omdbData.Poster !== 'N/A' ? omdbData.Poster : undefined,
      imdbID: omdbData.imdbID,
      plot: omdbData.Plot !== 'N/A' ? omdbData.Plot : undefined,
      genre: omdbData.Genre !== 'N/A' ? omdbData.Genre : undefined,
      status: 'To Watch' // Default status
    });
    
    // Save movie to database
    const savedMovie = await newMovie.save();
    
    res.status(201).json({
      message: 'Movie added to watchlist successfully',
      movie: savedMovie
    });
    
  } catch (error) {
    console.error('Error adding movie:', error.message);
    res.status(500).json({ 
      error: 'Failed to add movie',
      message: error.message 
    });
  }
});

/**
 * GET /api/movies
 * Retrieve all movies from the watchlist
 * Optional query parameter: status (To Watch | Watched)
 */
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    
    // Build filter object
    const filter = {};
    if (status && (status === 'To Watch' || status === 'Watched')) {
      filter.status = status;
    }
    
    // Fetch movies from database
    const movies = await Movie.find(filter).sort({ createdAt: -1 }); // Sort by newest first
    
    // Calculate statistics
    const totalMovies = await Movie.countDocuments();
    const watchedMovies = await Movie.countDocuments({ status: 'Watched' });
    const toWatchMovies = await Movie.countDocuments({ status: 'To Watch' });
    
    res.json({
      movies,
      stats: {
        total: totalMovies,
        watched: watchedMovies,
        toWatch: toWatchMovies
      }
    });
    
  } catch (error) {
    console.error('Error fetching movies:', error.message);
    res.status(500).json({ 
      error: 'Failed to retrieve movies',
      message: error.message 
    });
  }
});

/**
 * PUT /api/movies/:id
 * Update movie status (Watched / To Watch)
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // Validate status
    if (!status || !['To Watch', 'Watched'].includes(status)) {
      return res.status(400).json({ 
        error: 'Invalid status',
        message: 'Status must be either "To Watch" or "Watched"' 
      });
    }
    
    // Find and update movie
    const updatedMovie = await Movie.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true } // Return updated document and run validators
    );
    
    if (!updatedMovie) {
      return res.status(404).json({ 
        error: 'Movie not found',
        message: 'The specified movie does not exist in your watchlist' 
      });
    }
    
    res.json({
      message: `Movie status updated to "${status}"`,
      movie: updatedMovie
    });
    
  } catch (error) {
    console.error('Error updating movie:', error.message);
    res.status(500).json({ 
      error: 'Failed to update movie',
      message: error.message 
    });
  }
});

/**
 * DELETE /api/movies/:id
 * Delete a movie from the watchlist
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find and delete movie
    const deletedMovie = await Movie.findByIdAndDelete(id);
    
    if (!deletedMovie) {
      return res.status(404).json({ 
        error: 'Movie not found',
        message: 'The specified movie does not exist in your watchlist' 
      });
    }
    
    res.json({
      message: 'Movie deleted from watchlist successfully',
      movie: deletedMovie
    });
    
  } catch (error) {
    console.error('Error deleting movie:', error.message);
    res.status(500).json({ 
      error: 'Failed to delete movie',
      message: error.message 
    });
  }
});

module.exports = router;