import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import MovieCard from "./MovieCard";

const API = "https://api.themoviedb.org/3";

export default function Row({ title, fetchUrl, isLargeRow }) {
  const [items, setItems] = useState([]);
  const rowRef = useRef();

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(
        `${API}${fetchUrl}?api_key=${import.meta.env.VITE_TMDB_API_KEY}`
      );
      setItems(res.data.results);
    }
    fetchData();
  }, [fetchUrl]);

  const scroll = (dir) => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir === "left" ? -window.innerWidth * 0.6 : window.innerWidth * 0.6,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <div className="absolute left-0 top-10 z-20">
        <button
          onClick={() => scroll("left")}
          className="p-2 bg-black/60 rounded"
        >
          ◀
        </button>
      </div>
      <div
        className="overflow-x-auto flex gap-3 pb-4 row-scroll"
        ref={rowRef}
      >
        {items.map((item) => (
          <MovieCard key={item.id} item={item} isLarge={isLargeRow} />
        ))}
      </div>
      <div className="absolute right-0 top-10 z-20">
        <button
          onClick={() => scroll("right")}
          className="p-2 bg-black/60 rounded"
        >
          ▶
        </button>
      </div>
    </section>
  );
}
