# 🎬 Movie Watchlist App

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) application for tracking personal movie watchlists. Search for movies, fetch details from OMDB API, and manage your "To Watch" and "Watched" collections.

![Movie Watchlist App](https://img.shields.io/badge/MERN-Stack-blue) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green) ![React](https://img.shields.io/badge/React-18.2.0-blue) ![Node.js](https://img.shields.io/badge/Node.js-Express-green)

## ✨ Features

- 🔍 **Smart Movie Search**: Search by title, auto-fetch movie details from OMDB API
- 🎭 **Rich Movie Data**: Automatic poster, year, plot, genre, and ratings
- 📋 **Status Management**: Mark movies as "Watched" or "To Watch"
- 🎯 **Filter & Sort**: View all movies, only watched, or only to-watch
- 📊 **Statistics Dashboard**: Track total movies, watched count, etc.
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- 🎨 **Modern UI**: Beautiful card-based layout with animations
- ⚡ **Real-time Updates**: Instant status changes and live statistics
- **Movie Details**: See movie posters, year, genre, and plot summaries
- **Statistics**: Track total movies, watched count, and to-watch count
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Loading Indicators**: Visual feedback during API calls
- **Error Handling**: Graceful error messages and validation

## 🚀 Quick Start

### Prerequisites

Before running the application, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/atlas)
- **OMDB API Key** - [Get free API key here](http://www.omdbapi.com/apikey.aspx)

### Installation

1. **Clone or download the project**
   ```bash
   # If using git
   git clone <repository-url>
   cd movie-watchlist-app
   
   # Or extract the downloaded ZIP file
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   
   Edit the `.env` file in the `backend` directory:
   ```env
   # MongoDB Connection (use your MongoDB URL)
   MONGODB_URI=mongodb://localhost:27017/movie-watchlist
   
   # OMDB API Key (replace with your actual API key)
   OMDB_API_KEY=your_actual_api_key_here
   
   # Server Port
   PORT=5000
   ```

4. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

You need to run both backend and frontend servers:

1. **Start the Backend Server** (in one terminal)
   ```bash
   cd backend
   node server.js
   ```
   
   You should see:
   ```
   ✅ Connected to MongoDB
   🚀 Server is running on port 5000
   📡 API available at http://localhost:5000
   ```

2. **Start the Frontend React App** (in another terminal)
   ```bash
   cd frontend
   npm start
   ```
   
   The app will open automatically at `http://localhost:3000`

## 📁 Project Structure

```
movie-watchlist-app/
├── backend/                    # Node.js Express server
│   ├── models/
│   │   └── Movie.js           # MongoDB movie schema
│   ├── routes/
│   │   └── movies.js          # API routes for movies
│   ├── .env                   # Environment variables
│   ├── package.json           # Backend dependencies
│   └── server.js              # Main server file
├── frontend/                   # React application
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── MovieCard.jsx  # Individual movie display
│   │   │   ├── MovieForm.jsx  # Add movie form
│   │   │   └── MovieList.jsx  # Movie grid display
│   │   ├── App.css            # Main stylesheet
│   │   ├── App.js             # Main React component
│   │   ├── index.css          # Global styles
│   │   └── index.js           # React entry point
│   └── package.json           # Frontend dependencies
└── README.md                  # This file
```

## 🛠️ API Endpoints

### Backend API (Port 5000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/movies` | Get all movies (supports `?status=` filter) |
| POST | `/api/movies` | Add new movie by title |
| PUT | `/api/movies/:id` | Update movie status |
| DELETE | `/api/movies/:id` | Delete movie from watchlist |

### Example API Usage

```javascript
// Add a movie
POST http://localhost:5000/api/movies
{
  "title": "The Dark Knight"
}

// Get all movies
GET http://localhost:5000/api/movies

// Get only watched movies
GET http://localhost:5000/api/movies?status=Watched

// Update movie status
PUT http://localhost:5000/api/movies/64f7b8a9c8d4e5f6789abc12
{
  "status": "Watched"
}

// Delete a movie
DELETE http://localhost:5000/api/movies/64f7b8a9c8d4e5f6789abc12
```

## 🎯 How to Use

1. **Get OMDB API Key**: Visit [OMDB API](http://www.omdbapi.com/apikey.aspx) and get a free API key
2. **Add API Key**: Update the `OMDB_API_KEY` in your `backend/.env` file
3. **Start MongoDB**: Make sure MongoDB is running on your system
4. **Run the App**: Follow the installation steps above
5. **Add Movies**: Type any movie title and click "Add Movie"
6. **Manage Watchlist**: Mark movies as watched or delete them
7. **Filter Views**: Use filter buttons to view specific movie statuses

## 🔧 Troubleshooting

### Common Issues

**Backend won't start:**
- Check if MongoDB is running
- Verify your OMDB API key is correct
- Make sure port 5000 is not in use

**Frontend won't connect to backend:**
- Ensure backend server is running on port 5000
- Check if there are any CORS issues in browser console

**Movies not loading:**
- Verify your OMDB API key is valid and active
- Check your internet connection
- Look at backend server logs for error messages

**MongoDB connection issues:**
- Make sure MongoDB is installed and running
- Check if the MongoDB URI in `.env` is correct
- For MongoDB Atlas, ensure your IP is whitelisted

### Development Mode

For development with auto-restart:

```bash
# Backend with nodemon (auto-restart on changes)
cd backend
npm run dev

# Frontend (already has hot reload)
cd frontend
npm start
```

## 🚀 Deployment

### Backend Deployment
- Deploy to services like Heroku, Railway, or DigitalOcean
- Set environment variables in your hosting platform
- Use MongoDB Atlas for cloud database

### Frontend Deployment
- Build the production version: `npm run build`
- Deploy to services like Netlify, Vercel, or GitHub Pages
- Update API URL in production environment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OMDB API](http://www.omdbapi.com/) for movie data
- [MongoDB](https://www.mongodb.com/) for database
- [React](https://reactjs.org/) for the frontend framework
- [Express.js](https://expressjs.com/) for the backend framework

## 📧 Support

If you have any questions or run into issues, please:

1. Check this README for troubleshooting steps
2. Look at the browser console for error messages
3. Check the backend server logs
4. Open an issue on the repository

---

**Happy movie tracking! 🍿**