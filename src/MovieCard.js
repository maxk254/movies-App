// MovieCard.js
import React from "react";
import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.posterURL} alt={movie.title} className="movie-poster" />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="movie-description">{movie.description}</p>
        <p className="movie-rating">Rating: {movie.rating} / 5</p>
      </div>
    </div>
  );
}

export default MovieCard;
