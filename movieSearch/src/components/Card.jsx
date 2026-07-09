import React from 'react'
import "./Card.css";
const Card = ({showMovie}) => {
  return (
    <div className="movie-container">
    {showMovie.map((movie) => (
      <div className="movie-card" key={movie.id}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="movie-info">
          <h2>{movie.title}</h2>

          <p className="rating">⭐ {movie.vote_average.toFixed(1)}</p>

          <p className="date">📅 {movie.release_date}</p>

          <p className="overview">{movie.overview}</p>
        </div>
      </div>
    ))}
  </div>
  )
}

export default Card