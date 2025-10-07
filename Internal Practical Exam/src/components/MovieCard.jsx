import React, { useState } from "react";
import TrailerModal from "./TrailerModal";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ item, isLarge }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`relative min-w-[150px] ${
        isLarge ? "min-w-[220px]" : "min-w-[150px]"
      } cursor-pointer`}
    >
      <img
        className={`rounded-md shadow-md transition-transform ${
          isLarge ? "h-56" : "h-40"
        } object-cover`}
        src={`${IMAGE_BASE}${
          isLarge ? item.poster_path : item.backdrop_path || item.poster_path
        }`}
        alt={item.title || item.name}
        onClick={() => setOpen(true)}
      />
      <div className="mt-1 text-sm">{item.title || item.name}</div>

      {open && (
        <TrailerModal
          id={item.id}
          mediaType={item.media_type || (item.title ? "movie" : "tv")}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
