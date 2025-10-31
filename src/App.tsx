import './styles.css';
import React, { useEffect, useState } from 'react';
import MovieCard from './movie-cards';
import { Movie } from './type';
import './App.css';


const apiKey = 'e0df67e132eaa87f355b2cab077f9578';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortOption, setSortOption] = useState('');

  useEffect(() => {
    if (query === '') {
      fetchPopularMovies();
    } else {
      searchMovies();
    }
  }, [query, page]);

  const fetchPopularMovies = () => {
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&page=${page}`)
      .then(res => res.json())
      .then(data => {
        setMovies(data.results);
        setTotalPages(data.total_pages);
      });
  };

  const searchMovies = () => {
    fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(query)}&page=${page}`)
      .then(res => res.json())
      .then(data => {
        setMovies(data.results);
        setTotalPages(data.total_pages);
      });
  };

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const option = e.target.value;
    setSortOption(option);

    const sorted = [...movies];
    switch (option) {
      case 'release_asc':
        sorted.sort((a, b) => new Date(a.release_date).getTime() - new Date(b.release_date).getTime());
        break;
      case 'release_desc':
        sorted.sort((a, b) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime());
        break;
      case 'rating_asc':
        sorted.sort((a, b) => a.vote_average - b.vote_average);
        break;
      case 'rating_desc':
        sorted.sort((a, b) => b.vote_average - a.vote_average);
        break;
    }
    setMovies(sorted);
  };

  return (
    <div className="App">
      <header>
        <h1>Movie Explorer</h1>
        <div className="controls">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={query}
            onChange={e => {
              setPage(1);
              setQuery(e.target.value);
            }}
          />
          <select onChange={handleSort} value={sortOption}>
            <option value="">Sort By</option>
            <option value="release_asc">Release Date (Asc)</option>
            <option value="release_desc">Release Date (Desc)</option>
            <option value="rating_asc">Rating (Asc)</option>
            <option value="rating_desc">Rating (Desc)</option>
          </select>
        </div>
      </header>

      <main>
        <div className="movie-grid">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</button>
          <span>Page {page} of {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
        </div>
      </main>
    </div>
  );
}

export default App;
