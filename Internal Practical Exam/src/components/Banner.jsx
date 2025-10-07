import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p/original";

export default function Banner({ fetchUrl }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(
        `${API}${fetchUrl}?api_key=${import.meta.env.VITE_TMDB_API_KEY}`
      );
      const results = res.data.results;
      setMovie(results[Math.floor(Math.random() * results.length)]);
    }
    fetchData();
  }, [fetchUrl]);

  if (!movie) return null;

  return (
    <header
      className="relative h-96 text-white flex items-end"
      style={{
        backgroundImage: `linear-gradient(to top, rgba(6,18,26,0.85), rgba(6,18,26,0.2)), url(${IMAGE_BASE}${
          movie.backdrop_path || movie.poster_path
        })`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="p-8 max-w-2xl">
        <h1 className="text-4xl font-bold">{movie.title || movie.name}</h1>
        <p className="mt-4 line-clamp-3">{movie.overview}</p>
        <div className="mt-4 flex gap-3">
          <button className="bg-white text-black px-4 py-2 rounded">
            Play
          </button>
          <button className="bg-gray-700 px-4 py-2 rounded">More Info</button>
        </div>
      </div>
    </header>
  );
}
