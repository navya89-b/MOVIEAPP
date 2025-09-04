import React, { useState, useEffect } from 'react';
import Card from './Card';
import Modal from './modal';
import './Card.css';

function Container() {
  const [movielist, setmovielist] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ Use your real OMDb API key here
  const API_KEY = 'b6811854';

  // 🔁 Fetch default movies on first load
  useEffect(() => {
    fetchDefaultMovies();
  }, []);

  async function fetchDefaultMovies() {
    const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=avengers`);
    const data = await response.json();
    if (data.Response === "True") {
      setmovielist(data.Search);
    }
  }

  async function requestData() {
    if (query.trim() === '') return;

    const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
    const data = await response.json();

    if (data.Response === "True") {
      setmovielist(data.Search);
    } else {
      setmovielist([]);
    }
  }

  async function handleCardClick(imdbID) {
    const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`);
    const data = await response.json();
    setSelectedMovie(data);
    setIsModalOpen(true);
  }

  return (
    <div className="container">
      <h1>🎬 Movie App</h1>

      <div style={{ margin: '20px 0' }}>
        <input
          type="text"
          placeholder="Search for movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: '10px', width: '250px', marginRight: '10px' }}
        />
        <button onClick={requestData} style={{ padding: '10px 20px' }}>
          Search
        </button>
      </div>

      <div className="card-grid">
        {movielist.map((movie) => (
          <Card
            key={movie.imdbID}
            title={movie.Title}
            description={`Year: ${movie.Year}`}
            poster={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
            onClick={() => handleCardClick(movie.imdbID)}
          />
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        movie={selectedMovie}
      />
    </div>
  );
}

export default Container;
