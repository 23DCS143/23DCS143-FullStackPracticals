import React, { useEffect, useState } from "react";
import axios from "axios";
import YouTube from "react-youtube";

const API = "https://api.themoviedb.org/3";

export default function TrailerModal({ id, mediaType = "movie", onClose }) {
  const [videoKey, setVideoKey] = useState(null);

  useEffect(() => {
    async function fetchVideos() {
      try {
        const res = await axios.get(
          `${API}/${mediaType}/${id}/videos?api_key=${import.meta.env.VITE_TMDB_API_KEY}`
        );
        const vids = res.data.results;
        const trailer =
          vids.find((v) => v.type === "Trailer" && v.site === "YouTube") ||
          vids[0];
        setVideoKey(trailer?.key || null);
      } catch (err) {
        console.error(err);
      }
    }
    fetchVideos();
  }, [id, mediaType]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="bg-slate-900 rounded-lg max-w-3xl w-full">
        <div className="flex justify-between items-center p-2">
          <h3 className="text-lg">Trailer</h3>
          <button onClick={onClose} className="p-2">
            ✕
          </button>
        </div>
        <div className="p-4">
          {videoKey ? (
            <YouTube
              videoId={videoKey}
              opts={{ width: "100%", playerVars: { autoplay: 1 } }}
            />
          ) : (
            <div className="p-12 text-center">Trailer not available</div>
          )}
        </div>
      </div>
    </div>
  );
}
