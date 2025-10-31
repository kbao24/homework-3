import React from 'react';
import { Movie } from './type';

const imageBaseURL = 'https://image.tmdb.org/t/p/w500';

interface Props {
  movie: Movie;
}

const MovieCard: React.FC<Props> = ({ movie }) => {
  return (
    <div className="movie-card">
      <img src={imageBaseURL + movie.poster_path} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>Release Date: {movie.release_date || 'Unknown'}</p>
      <p>Rating: {movie.vote_average?.toFixed(1) || 'N/A'}</p>
    </div>
  );
};

export default MovieCard;
