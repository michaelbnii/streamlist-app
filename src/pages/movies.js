import React, { useState, useEffect } from 'react';

const TMDB_API_KEY = 'api_key;

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Establishing connection to TMDB API
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`)
      .then(response => response.json())
      .then(data => {
        setMovies(data.results);
        setLoading(false);
      })
      .catch(error => console.error("Error fetching movies:", error));
  }, []);

  if (loading) return <div>Loading movie data...</div>;

  return (
    <div className="container">
      <h1>Trending Movies</h1>
      <div className="movie-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {movies.map(movie => (
          <div key={movie.id} className="movie-card" style={{ border: '1px solid #ccc', padding: '10px' }}>
            <img 
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} 
              alt={movie.title} 
              style={{ width: '100%' }}
            />
            <h3>{movie.title}</h3>
            <p>Rating: {movie.vote_average}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;