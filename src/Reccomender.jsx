  import React, { useState } from "react";
  import axios from "axios";

  const PLATFORMS = ["Netflix", "Disney+", "Prime Video", "HBO Max"];
  const MOODS = [
    { label: "Feel-Good", value: "laughing" },
    { label: "Crybaby", value: "crying" },
    { label: "Romantic Vibes", value: "romantic" },
    { label: "Spooky Night", value: "scary" },
    { label: "Thrill Ride", value: "action" },
    { label: "Epic Adventures", value: "adventurous" },
  ];

  export default function Recommender() {
    const [platform, setPlatform] = useState("");
    const [mood, setMood] = useState("");
    const [contentType, setContentType] = useState("both");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState(null);

    const fetchRecommendations = async () => {
      if (!platform || !mood) return alert("Pick a platform and a mood");
      setLoading(true);
      try {
        const { data } = await axios.post(
          "https://recommender-backend-production.up.railway.app/api/recommend",
          { platform, mood, contentType }
        );
        setResults(Array.isArray(data?.results) ? data.results : []);
      } catch (e) {
        console.error(e);
        alert("Couldn’t fetch recommendations. Try again.");
      } finally {
        setLoading(false);
      }
    };

    const getPoster = (item) => {
      if (item?.posterUrl) return item.posterUrl;
      if (item?.image) return item.image;
      if (item?.poster_path) return `https://image.tmdb.org/t/p/w500${item.poster_path}`;
      return null;
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
        <div className="max-w-6xl mx-auto">
          <header className="mb-6 flex items-center gap-2">
            <span className="text-2xl">🎬</span>
            <h1 className="text-3xl md:text-4xl font-bold">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                What Should I Watch?
              </span>
            </h1>
          </header>

        <div className="flex flex-wrap gap-3 items-center mb-8">
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="rounded-lg border-gray-300 bg-white shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="">Platform…</option>
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>

          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="rounded-lg border-gray-300 bg-white shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          >
            <option value="">Mood…</option>
            {MOODS.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>

          <select
            value={contentType}
            onChange={(e) => setContentType(e.target.value)}
            className="rounded-lg border-gray-300 bg-white shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          >
            <option value="both">Both</option>
            <option value="movie">Movies</option>
            <option value="tv">TV Shows</option>
          </select>

          <button
            onClick={fetchRecommendations}
            className="px-5 py-2 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-yellow-400 shadow"
          >
            {loading ? "Loading…" : "Recommend"}
          </button>
        </div>

        {!loading && results.length === 0 && (
          <p className="text-gray-600">
            Pick your vibe and tap <span className="font-semibold">Recommend</span>.
          </p>
        )}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="h-64 bg-white rounded-xl shadow animate-pulse" />
              ))
            : results.map((item) => {
                const poster = getPoster(item);
                return (
                  <article
                    key={item.id ?? item.title}
                    className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col"
                  >
                    {poster ? (
                      <img
                        src={poster}
                        alt={item.title}
                        className="w-full h-48 object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400">
                        No image
                      </div>
                    )}

                    <div className="p-5 flex-1 flex flex-col">
                      <h2 className="font-semibold text-lg mb-1 line-clamp-2">{item.title}</h2>
                      {item.year && <span className="text-xs text-gray-500 mb-2">{item.year}</span>}

                      <button
                        className="mt-auto inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
                        onClick={() => setSelected(item)}
                      >
                        <span>▶</span>
                        <span>Watch trailer</span>
                      </button>
                    </div>
                  </article>
                );
              })}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 mb-4">
              <h3 className="text-xl font-semibold">{selected.title}</h3>
              <button
                className="px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>

            {selected.trailerUrl ? (
              <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
                <iframe
                  src={selected.trailerUrl}
                  title={`${selected.title} trailer`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="aspect-video w-full rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                Trailer coming soon
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
